"use client";

// Self-contained pledge form. Uses NO Webflow form classes (.input,
// .w-input, .button, .w-button, .join-form) — those were sabotaging
// the layout via fixed 50px heights, transparent backgrounds and
// blue defaults. All visual styling comes from the scoped .pledge-*
// classes in the <style> block below.
//
// On submit, POSTs to /api/pledge which subscribes the email to the
// "Unity Pledge Takers" list in Klaviyo (KLAVIYO_PLEDGE_LIST_ID).

import { useState } from "react";
import ShareModal from "./ShareModal";

const PLEDGE_TEXT =
  "I pledge to be a Unifier by seeking common ground and embracing UNITY over division.";

const SCOPED_CSS = `
  .pledge-block {
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    padding: 0 24px;
  }
  .pledge-heading {
    color: #fff;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: clamp(28px, 4vw, 56px);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    text-align: center;
    line-height: 1.05;
    margin: 0 0 24px;
  }
  .pledge-quote {
    color: #fff;
    font-family: "Futurastd book", sans-serif;
    font-style: italic;
    font-weight: 400;
    font-size: clamp(18px, 1.6vw, 24px);
    line-height: 1.45;
    text-align: center;
    margin: 0 0 32px;
  }
  .pledge-form {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .pledge-checkbox-row {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #fff;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .pledge-checkbox {
    appearance: none;
    -webkit-appearance: none;
    width: 24px;
    height: 24px;
    border: 2px solid #fff;
    background-color: transparent;
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    cursor: pointer;
    margin: 0;
    flex: 0 0 24px;
  }
  .pledge-checkbox:checked {
    background-color: #6624ee;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='square'><polyline points='4 12 10 18 20 6'/></svg>");
  }
  .pledge-field {
    display: flex;
    flex-direction: column;
  }
  .pledge-label {
    color: #fff;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin: 0 0 8px;
  }
  .pledge-input {
    display: block;
    width: 100%;
    height: 50px;
    box-sizing: border-box;
    padding: 0 14px;
    background-color: transparent;
    border: 2px solid #fff;
    border-radius: 0;
    color: #fff;
    font-family: "Futurastd book", sans-serif;
    font-size: 16px;
    line-height: 1.2;
    outline: none;
    -webkit-appearance: none;
    appearance: none;
  }
  .pledge-input::placeholder {
    color: rgba(255, 255, 255, 0.5);
    opacity: 1;
  }
  .pledge-input:focus {
    border-color: #fff;
    background-color: rgba(255, 255, 255, 0.08);
  }
  .pledge-input.pledge-zip {
    max-width: 200px;
    align-self: flex-start;
  }
  .pledge-submit {
    width: 280px;
    height: 56px;
    align-self: center;
    margin: 8px auto 0;
    background-color: #fff !important;
    color: #6624ee !important;
    border: 0 !important;
    border-radius: 0 !important;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    transition: transform 0.2s, background-color 0.2s;
  }
  .pledge-submit:hover {
    background-color: #f0e8ff !important;
  }
  .pledge-submit[aria-disabled="true"] {
    opacity: 0.5;
    cursor: not-allowed;
    background-color: #fff !important;
    color: #6624ee !important;
  }
  .pledge-submit[aria-disabled="true"]:hover {
    background-color: #fff !important;
    transform: none;
  }
`;

export default function PledgeForm() {
  const [agreed, setAgreed] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canSubmit =
    !submitting &&
    agreed &&
    fullName.trim().length > 0 &&
    /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/pledge", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          zip: zip.trim() || undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error || "Something went wrong, please try again");
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
      setModalOpen(true);
    } catch {
      setErrorMsg("Something went wrong, please try again");
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: SCOPED_CSS }} />
        <div className="pledge-block" style={{ textAlign: "center" }}>
          <h2 className="pledge-heading">Thank you for taking the pledge.</h2>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: "clamp(16px, 1.2vw, 20px)",
              lineHeight: 1.5,
              maxWidth: 540,
              margin: "0 auto",
            }}
          >
            You&apos;ve joined thousands committing to unity over division. Now
            help change the algorithm — share that you took the pledge.
          </p>
        </div>
        {modalOpen ? <ShareModal onClose={() => setModalOpen(false)} /> : null}
      </>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SCOPED_CSS }} />
      <div className="pledge-block">
        <h2 className="pledge-heading">Take the Unity Pledge</h2>
        <p className="pledge-quote">
          &ldquo;{PLEDGE_TEXT}&rdquo;
        </p>

        <form
          onSubmit={handleSubmit}
          method="POST"
          action="/api/pledge"
          className="pledge-form"
          noValidate={false}
        >
          {/* Pledge agreement checkbox — required */}
          <label className="pledge-checkbox-row">
            <input
              type="checkbox"
              name="agreed"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              required
              className="pledge-checkbox"
              aria-label="I agree to this pledge"
            />
            <span>I agree to this pledge</span>
          </label>

          {/* Full Name — required */}
          <div className="pledge-field">
            <label htmlFor="pledge-full-name" className="pledge-label">
              Full Name *
            </label>
            <input
              id="pledge-full-name"
              type="text"
              name="full_name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="First and Last Name"
              required
              maxLength={120}
              autoComplete="name"
              className="pledge-input"
            />
          </div>

          {/* Email — required */}
          <div className="pledge-field">
            <label htmlFor="pledge-email" className="pledge-label">
              Email Address *
            </label>
            <input
              id="pledge-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              maxLength={256}
              autoComplete="email"
              className="pledge-input"
            />
          </div>

          {/* Phone — optional */}
          <div className="pledge-field">
            <label htmlFor="pledge-phone" className="pledge-label">
              Phone (Optional)
            </label>
            <input
              id="pledge-phone"
              type="tel"
              name="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(555) 555-5555"
              maxLength={40}
              autoComplete="tel"
              className="pledge-input"
            />
          </div>

          {/* Zip — optional, narrower */}
          <div className="pledge-field">
            <label htmlFor="pledge-zip" className="pledge-label">
              Zip Code (Optional)
            </label>
            <input
              id="pledge-zip"
              type="text"
              name="zip"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              placeholder="12345"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={10}
              autoComplete="postal-code"
              className="pledge-input pledge-zip"
            />
          </div>

          {/* Submit — no `disabled` HTML attribute; aria-disabled + JS gating
              keeps user-agent gray styling from overriding the white/purple
              brand colors. */}
          <button
            type="submit"
            aria-disabled={!canSubmit}
            className="pledge-submit"
          >
            {submitting ? "Submitting…" : "Take the Pledge"}
          </button>

          {errorMsg ? (
            <div
              role="alert"
              style={{
                marginTop: 4,
                color: "#fff",
                background: "rgba(0,0,0,0.25)",
                padding: "12px 16px",
                fontFamily: '"Futurastd book", sans-serif',
                fontSize: 14,
                textAlign: "center",
              }}
            >
              {errorMsg}
            </div>
          ) : null}
        </form>
      </div>
    </>
  );
}
