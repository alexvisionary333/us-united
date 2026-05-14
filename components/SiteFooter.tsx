"use client";

import { usePathname } from "next/navigation";

// Routes where the GET UNIFIED / WALK WITH US signup block is suppressed
// because the page itself owns the primary CTA. Logo + social icons +
// Terms/Privacy links remain on every page.
const HIDE_GET_UNIFIED_ON: ReadonlySet<string> = new Set(["/unity-seats"]);

export default function SiteFooter() {
  const pathname = usePathname();
  const showGetUnified = !HIDE_GET_UNIFIED_ON.has(pathname ?? "");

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
            <form
              id="join-form"
              name="wf-form-Join-The-Movement"
              data-name="Join The Movement"
              method="POST"
              action="/api/email-signup"
              className="join-form"
              data-wf-page-id="60ed5f372f8585cd9e35d725"
              data-wf-element-id="97429ff3-392f-a108-0686-7686bd1f7944"
            >
              <input
                className="input w-input"
                maxLength={256}
                name="NAME"
                data-name="NAME"
                placeholder="Name"
                type="text"
                id="NAME-2"
                required
              />
              <input
                className="input zip w-input"
                maxLength={256}
                name="ZIP_CODE"
                data-name="ZIP_CODE"
                placeholder="Zip Code"
                type="text"
                id="ZIP_CODE"
                required
              />
              <input
                className="input email w-input"
                maxLength={256}
                name="EMAIL"
                data-name="EMAIL"
                placeholder="Email Address"
                type="email"
                id="EMAIL-2"
                required
              />
              <input
                type="submit"
                data-wait="..."
                className="submit w-button"
                value="Join"
              />
            </form>
            <div className="success-message w-form-done">
              <div
                data-is-ix2-target="1"
                className="lottie-animation"
                data-w-id="d2d823e7-29fd-6eb0-1cdd-b63b986f9763"
                data-animation-type="lottie"
                data-src="/documents/icn_check.json"
                data-loop="0"
                data-direction="1"
                data-autoplay="0"
                data-renderer="svg"
                data-default-duration="3.036369579362504"
                data-duration="0"
                data-loading="eager"
              ></div>
              <div
                data-w-id="1ea40d71-bd93-d8cd-1518-2591a28d3a2f"
                className="success-trigger"
              ></div>
              <p>Thank you for joining US United! Your details have been received!</p>
            </div>
            <div className="form-success-error w-form-fail">
              <div>Oops! Something went wrong while adding your details. Please try again.</div>
            </div>
          </div>
        </>
      ) : null}
      <div className="footer_social-links">
        <a
          href="https://www.tiktok.com/@us_united?_t=8jh1npCRGpa&_r=1"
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
      </div>
    </section>
  );
}
