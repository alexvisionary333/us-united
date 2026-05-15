import type { Metadata } from "next";
import { getPress, type PressItem } from "../../lib/data";

export const metadata: Metadata = {
  title: "Press | US United",
  description: "Coverage and announcements from US United.",
};

function PressRow({ item }: { item: PressItem }) {
  const hasUrl = !!item.url;
  const rowStyle: React.CSSProperties = {
    padding: "30px 6%",
    borderBottom: "1px solid rgba(255,255,255,0.15)",
    color: "#fff",
    textDecoration: "none",
    opacity: hasUrl ? 1 : 0.5,
    display: "block",
    width: "100%",
    maxWidth: "100%",
    boxSizing: "border-box",
    overflow: "hidden",
  };

  const titleEl = (
    <div
      className="press-row-title"
      style={{
        fontFamily: '"Futurastd Condensed", sans-serif',
        fontWeight: 700,
        fontSize: "clamp(18px, 2vw, 28px)",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        lineHeight: 1.2,
      }}
    >
      {item.title}
    </div>
  );

  const metaEl = (
    <div
      className="press-row-meta"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          fontFamily: '"Futurastd book", sans-serif',
          fontSize: 15,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          opacity: 0.85,
          whiteSpace: "nowrap",
        }}
      >
        {item.outlet}
      </div>
      {hasUrl ? (
        <span className="btn" style={{ whiteSpace: "nowrap" }}>Read →</span>
      ) : (
        <span
          style={{
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: 14,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: 0.7,
            whiteSpace: "nowrap",
          }}
        >
          Coming soon
        </span>
      )}
    </div>
  );

  if (hasUrl) {
    const isInternal = item.url!.startsWith("/");
    return (
      <a
        href={item.url!}
        target={isInternal ? undefined : "_blank"}
        rel={isInternal ? undefined : "noopener noreferrer"}
        style={rowStyle}
      >
        <div className="press-row">
          {titleEl}
          {metaEl}
        </div>
      </a>
    );
  }
  return (
    <div style={rowStyle} aria-disabled="true">
      <div className="press-row">
        {titleEl}
        {metaEl}
      </div>
    </div>
  );
}

// Press row layout.
// The Webflow CSS cascade and the inline styles on the title element
// can both squash the standard wrap behavior, so the breaking rules
// are forced with !important and use overflow-wrap: anywhere (more
// aggressive than break-word — wraps at any character, not only when
// no other opportunity exists).
// All flex children get max-width: 100% to prevent intrinsic
// min-content widths from overflowing the row in flex contexts.
const PRESS_ROW_CSS = `
  .press-row {
    display: flex;
    align-items: center;
    gap: 32px;
    flex-wrap: wrap;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    min-width: 0;
  }
  .press-row > * {
    min-width: 0;
    max-width: 100%;
  }
  .press-row .press-row-title {
    flex: 1 1 0;
    min-width: 0;
    max-width: 100%;
    white-space: normal !important;
    overflow-wrap: anywhere !important;
    word-break: normal;
    hyphens: auto;
  }
  @media (max-width: 1023px) {
    .press-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
    .press-row .press-row-title {
      flex: 0 0 auto;
      width: 100%;
      line-height: 1.3;
    }
    .press-row .press-row-meta {
      width: 100%;
      justify-content: flex-start;
      flex-wrap: wrap;
      gap: 12px 24px;
    }
    .press-row .press-row-meta > div {
      white-space: normal !important;
      overflow-wrap: anywhere !important;
      max-width: 100%;
    }
  }
  @media (max-width: 480px) {
    .press-row .press-row-title {
      line-height: 1.35;
    }
  }
`;

function PressGroup({ heading, items }: { heading: string; items: PressItem[] }) {
  if (items.length === 0) return null;
  return (
    <div style={{ marginBottom: "5vw" }}>
      <h3
        className="section-header"
        style={{
          textAlign: "left",
          paddingLeft: "6%",
          paddingRight: "6%",
          fontSize: "clamp(22px, 2.4vw, 32px)",
          marginBottom: 0,
        }}
      >
        {heading}
      </h3>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
        {items.map((item) => (
          <PressRow key={`${item.type}-${item.title}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function PressPage() {
  const all = getPress();
  const releases = all.filter((p) => p.type === "press-release");
  const coverage = all.filter((p) => p.type === "media-coverage");

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PRESS_ROW_CSS }} />
      {/* HERO — moderate height for a content index page, purple bg. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          minHeight: "40vh",
          padding: "8vw 0 4vw",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <h2 className="unity-seats-header">PRESS</h2>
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
          Coverage and announcements from US United.
        </p>
      </section>

      {/* PRESS RELEASES + MEDIA COVERAGE — purple section, listing groups. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "4vw",
          paddingBottom: "6vw",
        }}
      >
        <PressGroup heading="PRESS RELEASES" items={releases} />
        <PressGroup heading="MEDIA COVERAGE" items={coverage} />
      </section>

      {/* PRESS INQUIRIES — dark final block. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "8vw",
          paddingBottom: "8vw",
          textAlign: "center",
        }}
      >
        <div className="section-header">PRESS INQUIRIES</div>
        <div className="container w-container">
          <p
            className="cap-paragraph"
            style={{ color: "#fff", textAlign: "center" }}
          >
            For media inquiries, contact{" "}
            <a
              href="mailto:info@us-united.org"
              className="btn"
              style={{ display: "inline-block" }}
            >
              info@us-united.org
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
