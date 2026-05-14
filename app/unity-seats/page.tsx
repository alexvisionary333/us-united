import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unity Seats | US United",
  description:
    "Sports + music bring us together and demonstrate the power of unity. US United partners with leagues, teams and players to bring fans together in great unity seats.",
};

export default function UnitySeatsPage() {
  return (
    <>
      {/* HERO — brand image-bg pattern (section.unity-seats-unity is 100vh,
          padding 14vw/16vw, justify-content center, align-items flex-start).
          The Unsplash URL overrides the default concert-for-unity.webp from
          the existing CSS rule. .overlay_2 supplies the dark gradient.
          .unity-seats-header uses the noise-texture distressed-white style. */}
      <section
        className="section unity-seats-unity"
        style={{
          backgroundImage:
            'url("/images/uploads/unity-seats/Unity%20seats%20basketball.jpg")',
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "auto",
          minHeight: "70vh",
        }}
      >
        <div className="overlay_2"></div>
        <h2 className="unity-seats-header">UNITY SEATS</h2>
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
          Sports + music bring us together and demonstrate the power of unity.
        </p>
      </section>

      {/* BODY SPLIT — exact .videos-wrapper.margin-top.test pattern from
          /holiday-spectacular: .cap-paragraph.pledge.holiday-spectacular-cap
          (symmetric 80px margins, fits 50vw column without overflowing
          into the right column) + .video-thumbnail with .overlay-video. */}
      <div className="videos-wrapper margin-top test">
        <div className="section video video-content">
          <p className="cap-paragraph pledge holiday-spectacular-cap">
            Sports bring us together and demonstrate the power of unity. There
            is no better example of unity than a locker room and no larger
            example than 20,000+ fans uniting while cheering for their favorite
            team.<br />‍<br />
            US United partners with leagues, teams and players to bring fans
            who do not know each other together in great unity seats and on the
            scoreboard.<br />‍<br />
            <strong>Unity got me great seats to the game, division left me home alone.</strong>
            <br />‍<br />
            Check back for unity seats in your area.
          </p>
        </div>
        <div className="section video no-padding">
          <div className="overlay-video"></div>
          {/* Body split right column. Source file is ~27MB at native
              resolution; loading="lazy" defers it until user scrolls
              here. Flagged in the next-batch report — likely needs
              compression before production. */}
          <img
            src="/images/uploads/unity-seats/Unity seats baseball.jpg"
            loading="lazy"
            alt="Unity Seats — baseball game"
            className="video-thumbnail"
          />
        </div>
      </div>

      {/* VIDEOS BLOCK — dark section, three videos stacked vertically.
          Mixed aspect ratios: Denver Nuggets is 16:9 (9news embed),
          LA Bowl and Detroit Pistons are 9:16 (YouTube Shorts). Each
          wrapper sizes its own paddingTop to its native ratio. */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        {/* All three videos in a uniform 16:9 grid. Vertical Shorts
            (LA Bowl, Pistons) letterbox inside their 16:9 wrappers —
            YouTube handles the black bars. Equal sizing across all three. */}
        <div
          className="container w-container"
          style={{
            marginTop: "2vw",
            maxWidth: 1200,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
                .unity-seats-videos {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 24px;
                }
                @media (max-width: 768px) {
                  .unity-seats-videos {
                    grid-template-columns: 1fr;
                  }
                }
              `,
            }}
          />
          <div className="unity-seats-videos">
            {[
              {
                title: "Denver Nuggets",
                src: "https://www.9news.com/embeds/video/responsive/73-5317247d-db51-4731-93f8-a9a89c84c61c/iframe",
                allow: undefined as string | undefined,
              },
              {
                title: "LA Bowl",
                src: "https://www.youtube.com/embed/Ua_qtZQcQ0s",
                allow:
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
              },
              {
                title: "Detroit Pistons",
                src: "https://www.youtube.com/embed/2RA5TWc0CIA",
                allow:
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
              },
              {
                title: "Angels",
                src: "https://www.youtube.com/embed/j7bg_lshEpI",
                allow:
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
              },
            ].map((v) => (
              <div key={v.title}>
                <h3
                  className="unity-seats-header"
                  style={{
                    textAlign: "center",
                    fontSize: "clamp(22px, 2.4vw, 36px)",
                    marginTop: 0,
                    marginBottom: "1.5vw",
                    paddingLeft: 0,
                    paddingRight: 0,
                  }}
                >
                  {v.title}
                </h3>
                <div
                  className="w-video w-embed"
                  style={{
                    position: "relative",
                    paddingTop: "56.25%",
                    backgroundColor: "#000",
                  }}
                >
                  <iframe
                    src={v.src}
                    title={`${v.title} Unity Seats`}
                    allow={v.allow}
                    allowFullScreen
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — purple section with centered heading + email signup
          mirroring the existing footer .join-form Klaviyo-ready markup
          (action="/api/email-signup", existing success/fail divs). */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "8vw",
          paddingBottom: "8vw",
          textAlign: "center",
        }}
      >
        <div className="container w-container">
          <h2
            className="unity-seats-header"
            style={{
              textAlign: "center",
              paddingLeft: 0,
              paddingRight: 0,
              marginBottom: "2vw",
            }}
          >
            DISCOVER UNITY SEATS<br />IN YOUR AREA
          </h2>
          <p className="cap-paragraph" style={{ color: "#fff" }}>
            Sign up to be the first to know about upcoming Unity Seats events near you.
          </p>
          <div className="form-block w-form" style={{ marginTop: "3vw" }}>
            <form
              id="unity-seats-signup"
              name="wf-form-Unity-Seats-Signup"
              data-name="Unity Seats Signup"
              method="POST"
              action="/api/email-signup"
              className="join-form"
            >
              <input
                className="input w-input"
                maxLength={256}
                name="NAME"
                data-name="NAME"
                placeholder="Name"
                type="text"
                id="UNITY-SEATS-NAME"
                required
              />
              <input
                className="input zip w-input"
                maxLength={256}
                name="ZIP_CODE"
                data-name="ZIP_CODE"
                placeholder="Zip Code"
                type="text"
                id="UNITY-SEATS-ZIP"
                required
              />
              <input
                className="input email w-input"
                maxLength={256}
                name="EMAIL"
                data-name="EMAIL"
                placeholder="Email Address"
                type="email"
                id="UNITY-SEATS-EMAIL"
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
              <p>Thank you for joining US United! Your details have been received!</p>
            </div>
            <div className="form-success-error w-form-fail">
              <div>Oops! Something went wrong while adding your details. Please try again.</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
