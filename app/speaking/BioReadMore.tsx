"use client";

import { useState } from "react";

// Sits inside the dark ABOUT ADAM section. Short intro always visible.
// "Read More" expands the full multi-paragraph bio underneath. Brand
// .btn underlined arrow toggle.

const SHORT_INTRO =
  "Adam Mizel is an entrepreneur, investor, and movement builder who challenges audiences to make meaningful change, whether that's in their communities, at work, or in the everyday moments that shape their lives. Blending personal stories with the realities of a divided America, Adam gives people tools to drive hope and unity. His story is proof that small, deliberate actions can grow into something far bigger than we imagine. He is available for corporate keynote events as well as public events, festivals, academic events and other speaking engagements. Adam is represented by Leading Authorities, Inc.";

const FULL_BIO_PARAS: string[] = [
  "After a successful 30-year business career, from Morgan Stanley, to launching private equity firms and hedge funds, to starting and running public and private companies, Adam found himself unsettled by the deep divisions surfacing across the country in May 2020.",
  "That moment became a turning point in his life. Adam decided to apply his entrepreneurial problem-solving skills to one of the most complex challenges of our time: America's growing divide. Committed to taking meaningful action, he began building relationships with leaders focused on strengthening their communities, including Sheriff Chris Swanson of Flint, Michigan. In 2021, the two co-founded US United. What began as a bold idea evolved into a national unity movement grounded in action and community impact.",
  "Today, US United has built a network of close to 100 sheriffs committed to bringing unity into their communities. They have reached thousands of families across the country through giving events like the Holiday Spectacular, broken people out of their bubbles with a Unity Pledge and call to change the social media algorithm with weekly posts sharing acts of kindness and community connection; national online conversations called 30 For US; Unity Seats at professional sporting events across the NBA, WNBA, NFL, MLB, NWSL and more; and a recently completed summer cross-country road trip documenting real stories of unity happening at the grassroots level. Adam teaches audiences that they too can build unity in their careers and lives by following the Highway to Unity and that one voice is loud, but millions are a movement.",
];

export default function BioReadMore() {
  const [open, setOpen] = useState(false);
  const baseParaStyle: React.CSSProperties = {
    margin: 0,
  };
  return (
    <div
      style={{
        fontFamily: '"Futurastd book", sans-serif',
        color: "#fff",
        fontSize: "clamp(16px, 1.2vw, 20px)",
        lineHeight: 1.5,
        maxWidth: 900,
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <p style={{ marginTop: 0, marginBottom: 0 }}>{SHORT_INTRO}</p>
      <div
        style={{
          overflow: "hidden",
          maxHeight: open ? 2400 : 0,
          transition: "max-height .5s",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5em",
            paddingTop: "1.5em",
          }}
        >
          {FULL_BIO_PARAS.map((para, i) => (
            <p key={i} style={baseParaStyle}>
              {para}
            </p>
          ))}
        </div>
      </div>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }}
        role="button"
        aria-expanded={open}
        className="btn"
        style={{ display: "inline-block", marginTop: 24 }}
      >
        {open ? "Read Less" : "Read More"} →
      </a>
    </div>
  );
}
