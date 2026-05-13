import type { Metadata } from "next";
import PledgeForm from "./PledgeForm";

export const metadata: Metadata = {
  title: "Take the Unity Pledge | US United",
  description:
    "Join thousands of Americans choosing unity over division. Take the Unity Pledge.",
};

// Chris's video — preserved verbatim from the previous /unity-pledge build
// (YouTube id OgInJOk4VJo). Webflow .w-lightbox markup so the existing
// lightbox script (loaded via /webflow.js in layout) picks it up.
const chrisLightboxJson = `{
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=OgInJOk4VJo",
      "originalUrl": "https://www.youtube.com/watch?v=OgInJOk4VJo",
      "width": 940,
      "height": 528,
      "thumbnailUrl": "http://i.ytimg.com/vi/OgInJOk4VJo/hqdefault.jpg",
      "html": "<iframe class=\\"embedly-embed\\" src=\\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FOgInJOk4VJo&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DOgInJOk4VJo&image=http%3A%2F%2Fi.ytimg.com%2Fvi%2FOgInJOk4VJo%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube\\" width=\\"940\\" height=\\"528\\" scrolling=\\"no\\" title=\\"YouTube embed\\" frameborder=\\"0\\" allow=\\"autoplay; fullscreen; encrypted-media; picture-in-picture;\\" allowfullscreen=\\"true\\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}`;

export default function UnityPledgePage() {
  return (
    <>
      {/* HERO — solid brand purple, distressed white headline + subhead.
          Same .section.unity-seats-unity shell as /unity-seats, with the
          bg-image inline-overridden to a transparent value so the section's
          solid bg color shows through. minHeight prevents 100vh+padding
          overflow on short viewports. */}
      <section
        className="section unity-seats-unity"
        style={{
          backgroundImage: "none",
          backgroundColor: "#6624ee",
          height: "auto",
          minHeight: "60vh",
        }}
      >
        <h2 className="unity-seats-header">TAKE THE UNITY PLEDGE</h2>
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
          Join thousands of Americans choosing unity over division.
        </p>
      </section>

      {/* CHRIS'S VIDEO — heading + the existing Webflow w-lightbox markup
          (thumbnail /images/export.png, YouTube OgInJOk4VJo). Centered in
          a max-width container on a dark section to set up rhythm into
          the form section. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="section-header">WHY UNITY MATTERS — A MESSAGE FROM CHRIS</div>
        <div
          className="container w-container"
          style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto" }}
        >
          <div
            className="section video no-padding"
            style={{
              position: "relative",
              width: "100%",
              height: "auto",
              aspectRatio: "16 / 9",
              maxWidth: 960,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <div className="overlay-video"></div>
            <img
              src="/images/export.png"
              loading="lazy"
              sizes="100vw"
              srcSet="/images/export-p-500.png 500w, /images/export-p-800.png 800w, /images/export-p-1080.png 1080w, /images/export.png 1500w"
              alt=""
              className="video-thumbnail"
            />
            <a href="#" className="video-unity w-inline-block w-lightbox">
              <img
                src="https://uploads-ssl.webflow.com/6031208f0f36e89ea9d3a536/6032e28d143e8e31a8cc1fc5_icn_play.svg"
                loading="lazy"
                alt=""
                className="image-2"
              />
              <script
                type="application/json"
                className="w-json"
                dangerouslySetInnerHTML={{ __html: chrisLightboxJson }}
              />
            </a>
          </div>
        </div>
      </section>

      {/* PLEDGE FORM — purple section. PledgeForm renders its own
          section heading + quote + form so the order is controlled in
          one place. Scoped .pledge-* classes inside PledgeForm fully
          bypass Webflow's .w-input / .w-button / .input / .button rules
          which sabotaged previous attempts. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <PledgeForm />
      </section>

      {/* CHANGE THE ALGORITHM — dark final block, centered commitment copy. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "8vw",
          paddingBottom: "8vw",
          textAlign: "center",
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
              fontSize: 13,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              opacity: 0.75,
              marginBottom: 24,
            }}
          >
            When I take the pledge, I also commit to:
          </p>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd Condensed", sans-serif',
              fontWeight: 700,
              fontSize: "clamp(22px, 2.4vw, 34px)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.25,
              margin: 0,
            }}
          >
            I will help to Change the Algorithm by sharing at least one story a
            week on my social media showing how I or someone I saw performed
            an act of compassion or kindness that built commUNITY.
          </p>
        </div>
      </section>
    </>
  );
}
