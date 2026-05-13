import type { Metadata } from "next";
import MembersList from "./MembersList";
import { getSUNMembers } from "../../lib/data";

export const metadata: Metadata = {
  title: "Sheriff Unity Network | US United",
  description:
    "The Sheriff Unity Network (SUN) is a coalition of sheriffs across America committed to building unity in their communities.",
};

export default function SheriffUnityNetworkPage() {
  const members = getSUNMembers();

  return (
    <>
      {/* HERO — image bg, dark overlay, distressed white headline.
          .section.unity-seats-unity pattern with height auto + minHeight
          to grow with its own padding/content (same fix used on Road Trip
          and Unity Seats so the hero contains itself and doesn't bleed
          into the next section). */}
      <section
        className="section unity-seats-unity"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1605806616949-59450e59f9cf?w=2000')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "auto",
          minHeight: "70vh",
        }}
      >
        <div className="overlay_2"></div>
        <h2 className="unity-seats-header">SHERIFF UNITY NETWORK</h2>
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
          SUN — Sheriffs leading their communities in unity.
        </p>
      </section>

      {/* ABOUT SUN — full-width body copy, no inline logo block. Extra
          paddingTop separates from the hero so the body never visually
          overlaps the headline above. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "8vw",
          paddingBottom: "6vw",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}
        >
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: "clamp(18px, 1.5vw, 24px)",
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
        </div>
      </section>

      {/* LOGO + HERO IMAGE — dedicated section with the two placeholders
          side-by-side on desktop, single column on mobile.
          TODO: replace both with real assets when Adam provides them. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        {/* Two-up at >768px, stacked single-column on mobile. Both
            placeholders share aspect-ratio 1/1 so they render at equal
            heights in the side-by-side layout. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .sun-placeholders {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 24px;
                max-width: 900px;
                margin-left: auto;
                margin-right: auto;
              }
              @media (max-width: 768px) {
                .sun-placeholders {
                  grid-template-columns: 1fr;
                }
              }
            `,
          }}
        />
        <div className="sun-placeholders">
            {/* Logo — PNG with transparency; keep the dark #1a1a1a backing
                so a white/light-colored mark stays visible. object-fit:
                contain preserves the logo's native proportions. */}
            <div
              style={{
                aspectRatio: "1 / 1",
                backgroundColor: "#1a1a1a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
              }}
            >
              <img
                src="/images/uploads/sun/SUN Logo.png"
                alt="Sheriff Unity Network"
                loading="lazy"
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
            {/* Hero photo — fills the square, cover crop. */}
            <div
              style={{
                aspectRatio: "1 / 1",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/uploads/sun/SUN page image.jpeg"
                alt="Sheriff Unity Network in the community"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
        </div>
      </section>

      {/* SUN MEMBERS — purple section, interactive list, white-on-purple
          typography. */}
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

      {/* JOIN SUN — dark section, centered. */}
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
    </>
  );
}
