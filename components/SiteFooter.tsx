"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

// Routes where the GET UNIFIED / WALK WITH US signup block is suppressed
// because the page itself owns the primary CTA. Logo + social icons +
// Terms/Privacy links remain on every page.
const HIDE_GET_UNIFIED_ON: ReadonlySet<string> = new Set(["/unity-seats"]);

export default function SiteFooter() {
  const pathname = usePathname();
  const showGetUnified = !HIDE_GET_UNIFIED_ON.has(pathname ?? "");

  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onFooterSubmit = async (e: React.FormEvent) => {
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
          source: "Footer",
        }),
      });
      if (res.ok) {
        setStatus("success");
        setName("");
        setZip("");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="footer"
      data-w-id="273c6507-9158-cde1-0ce0-7d189b142139"
      className="footer"
    >
      <img
        src="/images/logo_us-united_white_cropped.svg"
        loading="lazy"
        width="150"
        alt="US United"
        className="image"
      />
      {showGetUnified ? (
        <>
          <h2 className="get-unified">GET UNIFIED!</h2>
          <p>WALK WITH US</p>
          <div className="form-block w-form">
            {status === "success" ? (
              <div className="success-message w-form-done" style={{ display: "block" }}>
                <p>Thank you for joining US United! Your details have been received!</p>
              </div>
            ) : (
              <form
                id="join-form"
                name="wf-form-Join-The-Movement"
                onSubmit={onFooterSubmit}
                className="join-form"
              >
                <input
                  className="input w-input"
                  maxLength={256}
                  name="NAME"
                  placeholder="Name"
                  type="text"
                  id="NAME-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  className="input zip w-input"
                  maxLength={256}
                  name="ZIP_CODE"
                  placeholder="Zip Code"
                  type="text"
                  id="ZIP_CODE"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  required
                />
                <input
                  className="input email w-input"
                  maxLength={256}
                  name="EMAIL"
                  placeholder="Email Address"
                  type="email"
                  id="EMAIL-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="submit"
                  className="submit w-button"
                  value={submitting ? "..." : "Join"}
                  aria-disabled={submitting}
                />
              </form>
            )}
            {status === "error" ? (
              <div className="form-success-error w-form-fail" style={{ display: "block" }}>
                <div>Oops! Something went wrong while adding your details. Please try again.</div>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
      <div className="footer_social-links">
        <a
          href="https://www.tiktok.com/@us.united"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/tik-tok-logo.svg" loading="lazy" alt="TikTok" className="icn_social" />
        </a>
        <a
          href="https://www.facebook.com/USUnitedOrg"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/icn_facebook.svg" loading="lazy" alt="Facebook" className="icn_social" />
        </a>
        <a
          href="https://www.instagram.com/US_United_Org/"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/icn_instagram.svg" loading="lazy" alt="Instagram" className="icn_social" />
        </a>
        <a
          href="https://www.youtube.com/@usunitedorg"
          target="_blank"
          rel="noopener noreferrer"
          className="btn_social w-inline-block"
        >
          <img src="/images/youtube-svgrepo-com-1.svg" loading="lazy" alt="YouTube" className="icn_social" />
        </a>
        <a
          href="https://twitter.com/US_United_Org"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/x-logo.svg" loading="lazy" alt="X (Twitter)" className="icn_social" />
        </a>
      </div>
      <div className="footer-links">
        <a href="/terms-of-use" className="footer-link">Terms of Use</a>
        <a href="/privacy-policy" className="footer-link">Privacy Policy</a>
        <a href="/contest-rules" className="footer-link">Contest Rules</a>
      </div>
    </section>
  );
}
