import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "National Unity Day",
  alternates: { canonical: "https://www.us-united.org/us-national-unity-day" },
};

const headStyle = `
.video-heading {
  pointer-events: none;
}
.outline {
  -webkit-text-stroke: 1px white;
  text-stroke: 1px white;
  color: transparent;
}
`;

const proclamationLightboxJson = `{
  "items": [],
  "group": ""
}`;

export default function NationalUnityDayPage() {
  const pledgeUrl = getSiteConfig().break_the_algorithm.pledge_url;
  const nud = getSiteConfig().national_unity_day;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: headStyle }} />

      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <h1 className="heading-10 _30-for-us">National Unity Day</h1>
          <div className="text-block-11 text-block-12 text-block-13 text-block-14">
            Mark your calendars. {nud.display} is National Unity Day! We are asking everyone to come together, celebrate our shared humanity, and <br /><br />
            MAKE THE CALL! <br /><br />
            Reach out and rebuild a relationship with a family member or friend that you have drifted from due to our divisive culture. Let National Unity Day be the reason to reconnect.
          </div>
          <a
            href="https://www.nationaldaycalendar.com/national-day/national-unity-day-second-saturday-in-december"
            id="calendar-btn"
            {...({ downloa: "national-day-logo.png" } as Record<string, string>)}
            target="_blank"
            className="calendar-btn w-button"
          ></a>
          <div className="div-block-14">
            <div className="div-block-15">
              <img
                src={encodeURI("/images/uploads/national unity day 2026.png")}
                loading="lazy"
                height="400"
                alt="National Unity Day 2026"
                className="image-us-national-day"
              />
              <a
                href="https://drive.google.com/uc?export=download&id=1xitWMVCGEI99LpC9443BQ45BwwaA0UMZ"
                id="download-btn"
                {...({ downloa: "national-day-logo.png" } as Record<string, string>)}
                className="download-btn w-button"
              >
                Download Logo
              </a>
            </div>
          </div>
          <div className="herobuttoncontainer"></div>
          <div className="text-block-11 text-block-12 text-block-13 text-block-14-copy">
            <strong className="bold-text-3">
              National Unity Day is an invitation to look beyond our personal, professional, and social media bubbles and connect with those from different backgrounds and experiences. It&#x27;s a chance to recognize the everyday acts of kindness and bridge building that are already happening in our communities and to be inspired to do more.<br /><br />
              National Unity Day was created by US United and approved by the National Day Calendar Registrar in 2025 and will be celebrated each calendar year during the second Saturday in December.
            </strong>
          </div>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
      </section>

      {/* TAKE THE PLEDGE — replaces the prior Unity Pledge in Action /
          share modal. Brand purple, centered CTA → Unity Hub pledge (bta.us-united.org). */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
          textAlign: "center",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}
        >
          <h2
            className="unity-seats-header"
            style={{
              textAlign: "center",
              paddingLeft: 0,
              paddingRight: 0,
              marginBottom: 16,
            }}
          >
            TAKE THE PLEDGE
          </h2>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: 18,
              lineHeight: 1.5,
              marginTop: 0,
              marginBottom: 32,
              paddingLeft: "6%",
              paddingRight: "6%",
            }}
          >
            Join thousands of Americans choosing unity over division. Take the
            Unity Pledge and help Change the Algorithm.
          </p>
          <a
            href={pledgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "16px 36px",
              border: "2px solid #fff",
              color: "#6624ee",
              backgroundColor: "#fff",
              fontFamily: '"Futurastd Condensed", sans-serif',
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Take the Pledge →
          </a>
        </div>
      </section>

      <section id="30-for-us" className="section mission section_grid">
        <div className="w-layout-grid grid-3">
          <a
            href="#"
            id="w-node-f4f431c6-a476-f0e3-359d-8dca1c019ec9-349ff7da"
            className="gallery_lightbox w-inline-block w-lightbox"
          >
            <img
              src="/images/PROCLAMATION---NATIONAL-UNITY-DAY--Second-Saturday-in-December.png"
              loading="lazy"
              alt="National Unity Day proclamation"
              className="gallery_lightbox_image"
            />
            <script
              type="application/json"
              className="w-json"
              dangerouslySetInnerHTML={{ __html: proclamationLightboxJson }}
            />
          </a>
        </div>
      </section>
    </>
  );
}
