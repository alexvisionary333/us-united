import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "Unity Events | US United",
  description:
    "Bringing Americans together through shared experiences — 30 For US, National Unity Day, and the Holiday Spectacular.",
};

const NUD_LOGO_SRC = encodeURI("/images/uploads/national unity day 2026.png");
const HERO_BG = encodeURI("/images/uploads/unity-seats/Unity seats football.webp");

// Scoped CSS targeting only the .unity-events-tiles container. Overrides
// the brand .unity tile constraints (max-height: 400px, align-items:
// center which makes children content-width) so multi-paragraph body
// copy is contained. Tile heights stretch to match each other; padding
// gives copy room; overflow: hidden seals any leaks.
const SCOPED_CSS = `
  .unity-events-tiles .unity-wrapper {
    align-items: stretch;
    flex-wrap: wrap;
    gap: 24px;
    padding-top: 5vw;
    padding-bottom: 5vw;
  }
  .unity-events-tiles .unity {
    width: calc(33.333% - 16px);
    max-height: none;
    min-height: 360px;
    padding: clamp(20px, 3vw, 40px) clamp(16px, 2.5vw, 32px);
    margin-left: 0;
    margin-right: 0;
    overflow: hidden;
    justify-content: center;
    align-items: stretch;
    box-sizing: border-box;
  }
  /* Critical: each tile is an <a>, and us-united.webflow.css:279 sets
     a { white-space: nowrap; }. That inherits to every descendant text
     node and forces the body copy onto a single line, which then gets
     clipped by .unity { overflow: hidden }. Force normal wrapping on
     every text child inside the tile. */
  .unity-events-tiles .unity,
  .unity-events-tiles .unity * {
    white-space: normal;
  }
  .unity-events-tiles .unity-title {
    width: 100%;
    font-size: clamp(22px, 2.4vw, 44px);
    line-height: 1.1;
    margin: 0;
  }
  .unity-events-tiles .ue-body {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    margin: clamp(12px, 1.5vw, 20px) 0 0;
    font-family: "Futurastd book", sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: clamp(16px, 1.5vw, 22px);
    line-height: 1.5;
    text-align: center;
    text-decoration: none;
    color: inherit;
    overflow-wrap: break-word;
  }
  .unity-events-tiles .ue-cta-row {
    width: 100%;
    margin-top: clamp(16px, 1.8vw, 24px);
    display: flex;
    justify-content: center;
  }
  /* CTA stays as one unbreakable phrase — three-class selector beats
     the .unity-events-tiles .unity * blanket above. */
  .unity-events-tiles .unity .ue-cta {
    white-space: nowrap;
  }
  .unity-events-tiles .ue-cta {
    display: inline-block;
    color: inherit;
    border-bottom: 2px solid currentColor;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: clamp(12px, 1vw, 14px);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
    padding-bottom: 2px;
    font-style: normal;
    text-decoration: none;
  }
  /* Black tile (.unity.unity-seats) defaults to silver text — force
     white so all type (heading, body, CTA underline) reads cleanly. */
  .unity-events-tiles .unity.unity-seats,
  .unity-events-tiles .unity.unity-seats * {
    color: #fff;
  }
  /* Logo above heading on the cream NUD tile. */
  .unity-events-tiles .ue-logo {
    display: block;
    width: 60%;
    max-width: 140px;
    height: auto;
    margin: 0 auto 16px;
  }
  /* Tablet: 2 tiles per row, last one full width. */
  @media (max-width: 991px) {
    .unity-events-tiles .unity {
      width: calc(50% - 12px);
      min-height: 320px;
      padding: 32px 24px;
    }
  }
  /* Mobile: stack. */
  @media (max-width: 767px) {
    .unity-events-tiles .unity {
      width: 100%;
      min-height: 0;
      padding: 32px 24px;
    }
  }
`;

export default function UnityEventsPage() {
  const cfg = getSiteConfig().national_unity_day;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SCOPED_CSS }} />

      {/* HERO — same .section.unity-seats-unity pattern as /unity-seats. */}
      <section
        className="section unity-seats-unity"
        style={{
          backgroundImage: `url("${HERO_BG}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "auto",
          minHeight: "70vh",
        }}
      >
        <div className="overlay_2"></div>
        <h2 className="unity-seats-header">UNITY EVENTS</h2>
        <p
          className="cap-paragraph"
          style={{
            position: "relative",
            zIndex: 2,
            color: "#fff",
            textAlign: "left",
            paddingLeft: "6%",
            paddingRight: "6%",
            marginTop: "1vw",
            maxWidth: 900,
          }}
        >
          Bringing Americans together through shared experiences.
        </p>
      </section>

      {/* PROGRAM TILES */}
      <div className="section what-we-do unity-events-tiles">
        <div className="unity-wrapper">
          <a href="/30-for-us" className="unity voice w-inline-block">
            <div className="unity-title">30 FOR US</div>
            <div className="ue-body">
              Monthly virtual town-hall conversations. Participants are
              randomly grouped into breakouts of 5-6 people for a 30-minute
              discussion on a current topic, teaching civil discourse and
              building connections outside our bubbles.
            </div>
            <div className="ue-cta-row">
              <span className="ue-cta">Join the Conversation →</span>
            </div>
          </a>

          <a
            href="/us-national-unity-day"
            className="unity action w-inline-block"
          >
            <img
              src={NUD_LOGO_SRC}
              alt="National Unity Day 2026"
              loading="lazy"
              className="ue-logo"
            />
            <div className="unity-title">NATIONAL UNITY DAY</div>
            <div className="ue-body">
              An annual day of sheriff-led giving events that unites
              communities nationwide. The next National Unity Day is{" "}
              {cfg.display}.
            </div>
            <div className="ue-cta-row">
              <span className="ue-cta">Learn More →</span>
            </div>
          </a>

          <a
            href="/press/holiday-spectacular-2024"
            className="unity unity-seats w-inline-block"
          >
            <div className="unity-title">HOLIDAY SPECTACULAR</div>
            <div className="ue-body">
              Our annual community-giving event partnering with sheriff&apos;s
              offices nationwide. The 7th Annual Holiday Giving Spectacular
              is {cfg.display}.
            </div>
            <div className="ue-cta-row">
              <span className="ue-cta">Learn More →</span>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
