import type { Metadata } from "next";
import MembersList from "./MembersList";
import { getSUNMembers } from "../../lib/data";

export const metadata: Metadata = {
  title: "Sheriff Unity Network | US United",
  description:
    "The Sheriff Unity Network (SUN) is a coalition of sheriffs across America committed to building unity in their communities.",
};

// Two-column rows used in Hero (headline | logo) and About (copy | photo).
// 1fr 1fr on desktop, stacked single-column at <=768px.
const SCOPED_CSS = `
  .sun-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: center;
    max-width: 1100px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 6%;
    padding-right: 6%;
  }
  @media (max-width: 768px) {
    .sun-row {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
`;

export default function SheriffUnityNetworkPage() {
  const members = getSUNMembers();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SCOPED_CSS }} />

      {/* HERO — purple bg. Headline + subhead on the left, SUN logo on
          the right. Two-column on desktop, stacked on mobile. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="sun-row">
          <div>
            <h2
              className="unity-seats-header"
              style={{ paddingLeft: 0, paddingRight: 0, marginTop: 0 }}
            >
              SHERIFF UNITY NETWORK
            </h2>
            <p
              className="cap-paragraph"
              style={{
                color: "#fff",
                textAlign: "left",
                paddingLeft: 0,
                paddingRight: 0,
                marginTop: "1vw",
                marginBottom: 0,
                maxWidth: 540,
              }}
            >
              SUN — Sheriffs leading their communities in unity.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: 32,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 0,
              }}
            >
              <img
                src={encodeURI("/images/uploads/sun/Sun-logo-new.png")}
                alt="Sheriff Unity Network logo"
                loading="lazy"
                width={241}
                height={240}
                style={{
                  maxWidth: 280,
                  width: "100%",
                  height: "auto",
                  display: "block",
                  imageRendering: "-webkit-optimize-contrast",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT — black bg. About copy on the left, sheriffs group photo on
          the right. Two-column on desktop, stacked on mobile. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="sun-row">
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: "clamp(16px, 1.3vw, 20px)",
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Sheriffs are unique in America: county-wide elected officials,
            typically non-partisan, who have earned significant community
            trust to help to build and support unity. We have created the
            Sheriff&apos;s Unity Network (SUN) to connect any of the 3,084
            Sheriff&apos;s across the country who share our vision to expand
            a grassroots movement for unity. SUN members are US United&apos;s
            local partners across an array of commUNITY events including the
            Holiday Giving Spectacular; Unity Seats at pro, college and high
            school sports and joint social and media communications.
          </p>
          <div style={{ overflow: "hidden" }}>
            <img
              src={encodeURI("/images/uploads/sun/sun page image new.jpeg")}
              alt="Sheriff Unity Network in the community"
              loading="lazy"
              width={5712}
              height={4284}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                imageRendering: "-webkit-optimize-contrast",
              }}
            />
          </div>
        </div>
      </section>

      {/* HOW TO JOIN — dark section, centered. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "8vw",
          paddingBottom: "8vw",
          textAlign: "center",
        }}
      >
        <div className="section-header">JOIN SUN</div>
        <div className="container w-container">
          <p
            className="cap-paragraph"
            style={{ color: "#fff", textAlign: "center" }}
          >
            If you would like to learn more about joining the SUN, connect
            with us at{" "}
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

      {/* SUN MEMBERS — purple section, interactive list. */}
      <section
        id="sun-members"
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="section-header">SUN MEMBERS</div>
        <div className="container w-container">
          <p
            className="cap-paragraph"
            style={{
              color: "#fff",
              textAlign: "center",
              marginBottom: "3vw",
            }}
          >
            Sheriffs from across the country have joined SUN.
          </p>
          <MembersList members={members} />
        </div>
      </section>
    </>
  );
}
