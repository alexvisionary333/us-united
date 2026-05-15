import { NextResponse } from "next/server";
import {
  isValidEmail,
  normalizePhone,
  splitName,
  subscribeToList,
} from "../../../lib/klaviyo";

export const runtime = "nodejs";

interface PledgeBody {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  zip?: unknown;
}

export async function POST(req: Request) {
  let body: PledgeBody;
  try {
    body = (await req.json()) as PledgeBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const zip = typeof body.zip === "string" ? body.zip.trim() : "";

  if (!fullName) {
    return NextResponse.json({ error: "Full name is required" }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  const listId = process.env.KLAVIYO_PLEDGE_LIST_ID || "";
  const { firstName, lastName } = splitName(fullName);

  const result = await subscribeToList(listId, {
    email,
    firstName,
    lastName,
    phone: normalizePhone(phone),
    properties: {
      source: "Unity Pledge Form",
      zip_code: zip || undefined,
    },
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error || "Subscribe failed" },
      { status: result.status >= 400 ? result.status : 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
