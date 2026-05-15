"use client";

// Reusable email signup form. POSTs to /api/subscribe with a per-page
// `source` label so Adam can segment inside Klaviyo. Renders an inline
// success or error message in place of the form on submit.

import { useState } from "react";

interface Props {
  source: string;
  formClassName?: string;
  nameClassName?: string;
  zipClassName?: string;
  emailClassName?: string;
  submitClassName?: string;
  submitValue?: string;
  showName?: boolean;
  showZip?: boolean;
  successMessage?: string;
  successWrapperClassName?: string;
  errorWrapperClassName?: string;
}

export default function SubscribeForm({
  source,
  formClassName,
  nameClassName,
  zipClassName,
  emailClassName,
  submitClassName,
  submitValue = "Submit",
  showName = true,
  showZip = true,
  successMessage = "Thanks for signing up!",
  successWrapperClassName,
  errorWrapperClassName,
}: Props) {
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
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
          source,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div
        className={successWrapperClassName}
        role="status"
        aria-live="polite"
        style={{
          color: "#fff",
          padding: "16px 20px",
          background: "rgba(0,0,0,0.25)",
          fontFamily: '"Futurastd book", sans-serif',
          fontSize: 16,
          textAlign: "center",
        }}
      >
        {successMessage}
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={formClassName} noValidate={false}>
        {showName ? (
          <>
            <label htmlFor={`subscribe-name-${source}`} style={{ display: "none" }}>
              Name
            </label>
            <input
              id={`subscribe-name-${source}`}
              className={nameClassName}
              type="text"
              name="NAME"
              placeholder="Name"
              maxLength={256}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </>
        ) : null}
        {showZip ? (
          <>
            <label htmlFor={`subscribe-zip-${source}`} style={{ display: "none" }}>
              Zip Code
            </label>
            <input
              id={`subscribe-zip-${source}`}
              className={zipClassName}
              type="text"
              name="ZIP_CODE"
              placeholder="Zip Code"
              maxLength={20}
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              required
            />
          </>
        ) : null}
        <label htmlFor={`subscribe-email-${source}`} style={{ display: "none" }}>
          Email Address
        </label>
        <input
          id={`subscribe-email-${source}`}
          className={emailClassName}
          type="email"
          name="EMAIL"
          placeholder="Email Address"
          maxLength={256}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="submit"
          className={submitClassName}
          value={submitting ? "..." : submitValue}
          aria-disabled={submitting}
        />
      </form>
      {status === "error" ? (
        <div
          className={errorWrapperClassName}
          role="alert"
          style={{
            color: "#fff",
            padding: "12px 16px",
            marginTop: 12,
            background: "rgba(0,0,0,0.25)",
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: 14,
            textAlign: "center",
          }}
        >
          Oops! Something went wrong. Please try again.
        </div>
      ) : null}
    </>
  );
}
