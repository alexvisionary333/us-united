"use client";

import { useState } from "react";
import type { SpeakingTopic } from "../../lib/data";

// Lives inside a purple section so all typography is white. Row dividers
// use rgba(255,255,255,0.2). + icon rotates 45° to × on expand.

function TopicRow({ topic }: { topic: SpeakingTopic }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{
          appearance: "none",
          WebkitAppearance: "none",
          background: "none",
          border: 0,
          padding: "30px 0",
          margin: 0,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          fontFamily: '"Futurastd Condensed", sans-serif',
          fontWeight: 700,
          fontSize: "clamp(22px, 2.6vw, 38px)",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: "#fff",
          textAlign: "left",
        }}
      >
        <span>{topic.title}</span>
        <span
          aria-hidden="true"
          style={{
            fontSize: 36,
            lineHeight: 1,
            fontWeight: 300,
            transition: "transform .2s",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            marginLeft: 24,
            color: "#fff",
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          overflow: "hidden",
          maxHeight: open ? 600 : 0,
          transition: "max-height .4s",
        }}
      >
        <div
          style={{
            padding: "0 0 30px",
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: "clamp(15px, 1.2vw, 18px)",
            lineHeight: 1.5,
            color: "#fff",
            opacity: 0.85,
            maxWidth: 800,
          }}
        >
          {topic.description}
        </div>
      </div>
    </div>
  );
}

export default function SpeakingTopicsAccordion({
  topics,
}: {
  topics: SpeakingTopic[];
}) {
  return (
    <div style={{ width: "100%", maxWidth: 940, margin: "0 auto" }}>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)" }}>
        {topics.map((t) => (
          <TopicRow key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
