"use client";

// 30 For US join form. POSTs to /api/subscribe with source: "30 For US"
// so Adam can segment inside Klaviyo. Visible labels match the original
// Webflow markup; styling comes from existing .text-field*/.submit.orange
// classes.

import { useState } from "react";

export default function JoinForm() {
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          email: email.trim(),
          zip: zip.trim() || undefined,
          source: "30 For US",
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div className="form-block-2 w-form">
        <div className="success-message-2 w-form-done" style={{ display: "block" }}>
          <div className="text-block-9">
            Thanks for signing up! We&apos;ll send you a link to the next 30 For US.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-block-2 w-form">
      <form
        id="form-30-for-us"
        name="email-form"
        onSubmit={onSubmit}
      >
        <label htmlFor="NAME-3">Name</label>
        <input
          className="text-field w-input"
          maxLength={256}
          name="NAME"
          placeholder=""
          type="text"
          id="NAME-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="ZIP_CODE-2">Zip Code</label>
        <input
          className="text-field-2 w-input"
          maxLength={256}
          name="ZIP_CODE"
          placeholder=""
          type="text"
          id="ZIP_CODE-2"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          required
        />
        <label htmlFor="EMAIL-3">Email Address</label>
        <input
          className="text-field-3 w-input"
          maxLength={256}
          name="EMAIL"
          placeholder=""
          type="email"
          id="EMAIL-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="submit"
          className="submit orange w-button"
          value={submitting ? "Please wait..." : "Submit"}
          aria-disabled={submitting}
        />
      </form>
      {status === "error" ? (
        <div className="w-form-fail" style={{ display: "block" }}>
          <div>Oops! Something went wrong while submitting the form.</div>
        </div>
      ) : null}
    </div>
  );
}
