// Klaviyo Client Subscriptions API helper.
//
// Endpoint: POST https://a.klaviyo.com/client/subscriptions/?company_id=<KEY>
// Docs: https://developers.klaviyo.com/en/reference/create_client_subscription
//
// This is the unauthenticated client-side subscriptions endpoint — keyed
// by the Klaviyo public company ID via the company_id query param. No
// Authorization header is required (and a private server key would be
// rejected here). The value we have on hand (KLAVIYO_PUBLIC_API_KEY) is
// the company ID; the env var is named that way for historical reasons.
//
// If Adam later provides a private server API key, this file can be
// swapped to the profile-subscription-bulk-create-jobs endpoint with
// `Authorization: Klaviyo-API-Key <private key>`.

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

// "Jane Doe Smith" → { firstName: "Jane", lastName: "Doe Smith" }. First
// whitespace splits first from rest.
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

export async function subscribeToList(
  listId: string,
  profile: ProfileInput,
): Promise<KlaviyoResult> {
  const companyId = process.env.KLAVIYO_PUBLIC_API_KEY;
  if (!companyId) {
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

  const profileAttributes: Record<string, unknown> = {
    email: profile.email.trim(),
  };
  if (profile.firstName) profileAttributes.first_name = profile.firstName;
  if (profile.lastName) profileAttributes.last_name = profile.lastName;
  if (profile.phone) profileAttributes.phone_number = profile.phone;
  if (Object.keys(cleanProperties).length > 0) {
    profileAttributes.properties = cleanProperties;
  }

  const body = {
    data: {
      type: "subscription",
      attributes: {
        custom_source: (cleanProperties.source as string) || "Website Form",
        profile: {
          data: {
            type: "profile",
            attributes: profileAttributes,
          },
        },
      },
      relationships: {
        list: { data: { type: "list", id: listId } },
      },
    },
  };

  const url = `https://a.klaviyo.com/client/subscriptions/?company_id=${encodeURIComponent(
    companyId,
  )}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        revision: KLAVIYO_REVISION,
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    });

    // Client subscriptions endpoint returns 202 Accepted on success and
    // an empty body — don't try to parse.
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
      // Non-JSON body; fall back to status code.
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
