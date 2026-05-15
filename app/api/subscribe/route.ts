import { NextResponse } from "next/server";
import {
  isValidEmail,
  splitName,
  subscribeToList,
} from "../../../lib/klaviyo";

export const runtime = "nodejs";

interface SubscribeBody {
  name?: unknown;
  email?: unknown;
  zip?: unknown;
  source?: unknown;
}

export async function POST(req: Request) {
  let body: SubscribeBody;
  try {
    body = (await req.json()) as SubscribeBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const zip = typeof body.zip === "string" ? body.zip.trim() : "";
  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim()
      : "Website Form";

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  const listId = process.env.KLAVIYO_GENERAL_LIST_ID || "";
  const { firstName, lastName } = name ? splitName(name) : { firstName: "", lastName: "" };

  const result = await subscribeToList(listId, {
    email,
    firstName,
    lastName,
    properties: {
      source,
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
