import type { Metadata } from "next";
import { getPress, type PressItem } from "../../lib/data";

export const metadata: Metadata = {
  title: "Press | US United",
  description: "Coverage and announcements from US United.",
};

function PressRow({ item }: { item: PressItem }) {
  const hasUrl = !!item.url;
  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 32,
    padding: "30px 6%",
    borderBottom: "1px solid rgba(255,255,255,0.15)",
    color: "#fff",
    textDecoration: "none",
    opacity: hasUrl ? 1 : 0.5,
    flexWrap: "wrap",
  };

  const titleEl = (
    <div
      style={{
        fontFamily: '"Futurastd Condensed", sans-serif',
        fontWeight: 700,
        fontSize: "clamp(18px, 2vw, 28px)",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        lineHeight: 1.2,
        flex: "1 1 0",
        minWidth: 240,
        overflowWrap: "break-word",
        wordBreak: "break-word",
      }}
    >
      {item.title}
    </div>
  );

  const metaEl = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        flexShrink: 0,
        flexGrow: 0,
        flexBasis: "auto",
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
        {titleEl}
        {metaEl}
      </a>
    );
  }
  return (
    <div style={rowStyle} aria-disabled="true">
      {titleEl}
      {metaEl}
    </div>
  );
}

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
