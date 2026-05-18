// Klaviyo server-side subscribe helper.
//
// Two-step pattern (required by the 2024-10-15 API revision):
//   1. POST /api/profiles/    — upsert profile with full attributes
//                                (first_name, last_name, phone_number,
//                                custom properties). On 409 conflict,
//                                PATCH the existing profile id.
//   2. POST /api/profile-subscription-bulk-create-jobs/
//                              — subscribe the email to the list
//                                (only email + marketing consent allowed
//                                in the embedded profile here).
//
// The bulk subscription endpoint's embedded profile sub-resource does
// not accept first_name/last_name/properties — those have to live on
// the parent profile record. Hence the two calls.
//
// Both calls authenticate with the private key in KLAVIYO_PUBLIC_API_KEY
// (env var name kept for backward compatibility — value is a pk_*
// private key).

const KLAVIYO_PROFILES_ENDPOINT = "https://a.klaviyo.com/api/profiles/";
const KLAVIYO_SUBSCRIBE_ENDPOINT =
  "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/";
const KLAVIYO_REVISION = "2024-10-15";

export interface ProfileInput {
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  properties?: Record<string, string | number | boolean | null | undefined>;
}

export interface KlaviyoResult {
  ok: boolean;
  status: number;
  error?: string;
}

// "Jane Doe Smith" → { firstName: "Jane", lastName: "Doe Smith" }.
export function splitName(full: string): { firstName: string; lastName: string } {
  const trimmed = full.trim();
  const idx = trimmed.indexOf(" ");
  if (idx === -1) return { firstName: trimmed, lastName: "" };
  return {
    firstName: trimmed.slice(0, idx),
    lastName: trimmed.slice(idx + 1).trim(),
  };
}

export function isValidEmail(email: string): boolean {
  if (typeof email !== "string") return false;
  return /^\S+@\S+\.\S+$/.test(email.trim());
}

// E.164-ish normalization. Strips everything except digits and a leading +.
// US-only 10-digit inputs get +1 prepended.
export function normalizePhone(phone: string | undefined): string | undefined {
  if (!phone) return undefined;
  const cleaned = phone.replace(/[^\d+]/g, "");
  if (!cleaned) return undefined;
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.length === 10) return `+1${cleaned}`;
  if (cleaned.length === 11 && cleaned.startsWith("1")) return `+${cleaned}`;
  return cleaned;
}

function authHeaders(apiKey: string): Record<string, string> {
  return {
    Authorization: `Klaviyo-API-Key ${apiKey}`,
    revision: KLAVIYO_REVISION,
    accept: "application/json",
    "content-type": "application/json",
  };
}

// Best-effort upsert. Creates a new profile; on 409 (duplicate email),
// extracts the existing profile id and PATCHes it. Errors here are
// logged via the returned result but do not block the caller — the
// subscription job below will still work for an existing profile.
async function upsertProfile(
  apiKey: string,
  profile: ProfileInput,
  properties: Record<string, string | number | boolean>,
): Promise<void> {
  const profileAttributes: Record<string, unknown> = {
    email: profile.email.trim(),
  };
  if (profile.firstName) profileAttributes.first_name = profile.firstName;
  if (profile.lastName) profileAttributes.last_name = profile.lastName;
  if (profile.phone) profileAttributes.phone_number = profile.phone;
  if (Object.keys(properties).length > 0) {
    profileAttributes.properties = properties;
  }

  const createBody = {
    data: { type: "profile", attributes: profileAttributes },
  };

  try {
    const res = await fetch(KLAVIYO_PROFILES_ENDPOINT, {
      method: "POST",
      headers: authHeaders(apiKey),
      body: JSON.stringify(createBody),
    });

    if (res.status === 201 || res.status === 200) return; // created
    if (res.status !== 409) return; // some other error — let subscribe try anyway

    // 409 conflict — profile exists. Pull the existing id and PATCH it
    // so name/properties land on the record.
    const errBody = await res.json().catch(() => ({}));
    const existingId: string | undefined =
      errBody?.errors?.[0]?.meta?.duplicate_profile_id;
    if (!existingId) return;

    const patchBody = {
      data: {
        type: "profile",
        id: existingId,
        attributes: profileAttributes,
      },
    };
    await fetch(`${KLAVIYO_PROFILES_ENDPOINT}${existingId}/`, {
      method: "PATCH",
      headers: authHeaders(apiKey),
      body: JSON.stringify(patchBody),
    });
  } catch {
    // Network error — non-fatal; subscription call will still try.
  }
}

export async function subscribeToList(
  listId: string,
  profile: ProfileInput,
): Promise<KlaviyoResult> {
  const apiKey = process.env.KLAVIYO_PUBLIC_API_KEY;
  if (!apiKey) {
    return { ok: false, status: 500, error: "KLAVIYO_PUBLIC_API_KEY not set" };
  }
  if (!listId) {
    return { ok: false, status: 500, error: "Klaviyo list ID not set" };
  }
  if (!isValidEmail(profile.email)) {
    return { ok: false, status: 400, error: "Invalid email" };
  }

  // Strip empty/undefined values from properties.
  const cleanProperties: Record<string, string | number | boolean> = {};
  if (profile.properties) {
    for (const [k, v] of Object.entries(profile.properties)) {
      if (v !== undefined && v !== null && v !== "") {
        cleanProperties[k] = v as string | number | boolean;
      }
    }
  }

  // Step 1: ensure the profile record carries full attributes.
  await upsertProfile(apiKey, profile, cleanProperties);

  // Step 2: subscribe email to the list. The embedded profile here only
  // accepts email + phone_number + subscriptions — name/properties are
  // intentionally omitted.
  const subscribeBody = {
    data: {
      type: "profile-subscription-bulk-create-job",
      attributes: {
        custom_source: (cleanProperties.source as string) || "Website Form",
        profiles: {
          data: [
            {
              type: "profile",
              attributes: {
                email: profile.email.trim(),
                subscriptions: {
                  email: { marketing: { consent: "SUBSCRIBED" } },
                },
              },
            },
          ],
        },
      },
      relationships: {
        list: { data: { type: "list", id: listId } },
      },
    },
  };

  try {
    const res = await fetch(KLAVIYO_SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: authHeaders(apiKey),
      body: JSON.stringify(subscribeBody),
    });

    if (res.status === 202 || res.status === 200 || res.status === 201) {
      return { ok: true, status: res.status };
    }

    let errorMessage = `Klaviyo returned ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.errors?.[0]?.detail) {
        errorMessage = errBody.errors[0].detail;
      }
    } catch {
      // Non-JSON; fall back to status code.
    }
    return { ok: false, status: res.status, error: errorMessage };
  } catch (err) {
    return {
      ok: false,
      status: 500,
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}
