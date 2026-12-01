import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "Unity in Action — Road Trip",
};

const noscriptBgVideoStyle = `
  [data-wf-bgvideo-fallback-img] {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    [data-wf-bgvideo-fallback-img] {
      position: absolute;
      z-index: -100;
      display: inline-block;
      height: 100%;
      width: 100%;
      object-fit: cover;
    }
  }`;

export default function UnityInActionRoadTripPage() {
  const pledgeUrl = getSiteConfig().break_the_algorithm.pledge_url;
  return (
    <>
      <section data-w-id="d4710012-fe2e-52ab-380d-90512858ac18" className="section start auto-height">
        <div
          data-poster-url="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-poster-00001.jpg"
          data-video-urls="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-transcode.mp4,https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-transcode.webm"
          data-autoplay="true"
          data-loop="true"
          data-wf-ignore="true"
          data-w-id="d4710012-fe2e-52ab-380d-90512858ac1e"
          className="background-video w-background-video w-background-video-atom"
        >
          <video
            id="d4710012-fe2e-52ab-380d-90512858ac1e-video"
            autoPlay
            loop
            style={{
              backgroundImage:
                'url("https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-poster-00001.jpg")',
            }}
            muted
            playsInline
            data-wf-ignore="true"
            data-object-fit="cover"
          >
            <source
              src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-transcode.mp4"
              data-wf-ignore="true"
            />
            <source
              src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-transcode.webm"
              data-wf-ignore="true"
            />
          </video>
          <noscript>
            <style dangerouslySetInnerHTML={{ __html: noscriptBgVideoStyle }} />
            <img
              data-wf-bgvideo-fallback-img="true"
              src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025-poster-00001.jpg"
              alt="It Starts With US documentary poster"
            />
          </noscript>
          <div aria-live="polite">
            <button
              type="button"
              data-w-bg-video-control="true"
              aria-controls="d4710012-fe2e-52ab-380d-90512858ac1e-video"
              className="w-backgroundvideo-backgroundvideoplaypausebutton play-pause-button w-background-video--control"
            >
              <span>
                <img
                  src="https://uploads-ssl.webflow.com/6022af993a6b2191db3ed10c/628299f8aa233b83918e24fd_Pause.svg"
                  loading="lazy"
                  alt="Pause video"
                />
              </span>
              <span hidden>
                <img
                  loading="lazy"
                  alt="Play video"
                  src="https://uploads-ssl.webflow.com/6022af993a6b2191db3ed10c/628298b20ae0236682d4b87f_Play-24.svg"
                />
              </span>
            </button>
          </div>
        </div>
      </section>

      <section data-w-id="64a7e85f-4d96-6dc4-8883-b31941582186" className="section start-tablet">
        <div className="w-layout-grid grid-tablet">
          <div id="w-node-_64a7e85f-4d96-6dc4-8883-b31941582188-f7620b67" className="grid-block hidden_mobile"></div>
          <div className="grid-block">
            <h1 className="heading-14">UNITY <span className="text-outline outline-white">starts</span> with us.</h1>
            <div className="logos-wrapper">
              <div className="logo-div"><img src="/images/concert-logo.svg" loading="lazy" alt="Voice of Unity Concert" /></div>
              <div className="logo-div"><img src="/images/30-for-us-logo.svg" loading="lazy" alt="30 For US" /></div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-copy unity-seats-unity unity-pledge"
        style={{ height: "auto", minHeight: "70vh" }}
      >
        <a id="HOME-PAGE" href="/" className="button-6 w-button">HOME PAGE</a>
        <div className="overlay_2-copy">
          <div className="overlay-video"></div>
        </div>
        <h2 className="unity-seats-header-copy holiday-spectacular-heading-copy">
          Unity in Action Road Trip<br />
          Summer 2025
        </h2>
      </section>

      {/* Road trip narrative + three YouTube Shorts recap embeds.
          Shorts are 9:16 (padding-top 177.78%). 3-column grid on desktop,
          single column on mobile via grid-template-columns with minmax. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="container w-container">
          <p
            className="paragraph-5"
            style={{ marginLeft: 0, marginRight: 0, marginBottom: "3vw" }}
          >
            US United traveled across America in the summer of 2025 to meet
            with members of our Sheriffs Unity Network (SUN) and hundreds of
            Americans to capture inspirational stories of commUNITY and
            provide us all a playbook to reunite our country.
          </p>

          {/* Three 9:16 Shorts, capped at 280px wide each, centered.
              Single column at <= 768px wraps to one centered column
              capped at 320px. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `
                .road-trip-videos {
                  display: grid;
                  grid-template-columns: repeat(3, minmax(0, 280px));
                  gap: 24px;
                  justify-content: center;
                }
                @media (max-width: 768px) {
                  .road-trip-videos {
                    grid-template-columns: 1fr;
                    max-width: 320px;
                    margin-left: auto;
                    margin-right: auto;
                  }
                }
              `,
            }}
          />
          <div className="road-trip-videos">
            {[
              { title: "First Block — South", id: "CWOCPfJ_Piw" },
              { title: "Second Block — Northeast", id: "JFEPH-BlB90" },
              { title: "Full Road Trip Recap", id: "96frM5pSAqs" },
            ].map((v) => (
              <div key={v.id}>
                <h3
                  className="unity-seats-header"
                  style={{
                    textAlign: "center",
                    fontSize: "clamp(16px, 1.6vw, 22px)",
                    lineHeight: 1.15,
                    marginTop: 0,
                    marginBottom: 12,
                    paddingLeft: 0,
                    paddingRight: 0,
                    minHeight: "calc(2 * 1.15em)",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                  }}
                >
                  {v.title}
                </h3>
                <div
                  className="w-video w-embed"
                  style={{
                    position: "relative",
                    paddingTop: "177.78%",
                    backgroundColor: "#1a1a1a",
                  }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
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

          <p
            className="paragraph-5"
            style={{
              marginLeft: 0,
              marginRight: 0,
              marginTop: "3vw",
              marginBottom: 0,
            }}
          >
            A full-length documentary capturing the Unity in Action Road Trip
            is in production and will be released in 2027.
          </p>
        </div>
      </section>

      <div data-w-id="b172d0f6-bc19-576b-ef44-57c286a0fc94" className="section news">
        <div className="section-header">NEWS</div>
        <div className="container-news w-container">
          <div className="news-collection w-dyn-list">
            <div role="list" className="news-list w-dyn-items">
              <div role="listitem" className="news-item w-dyn-item">
                <a
                  data-w-id="bb5ae2f5-86a8-5d07-2ca6-66d5eabee673"
                  style={{ opacity: 0 }}
                  href="#"
                  className="news-item-link w-inline-block"
                >
                  <div className="thumb_feature-image">
                    <div className="gradient"></div>
                    <img src="" loading="lazy" alt="" className="img_feature w-dyn-bind-empty" />
                  </div>
                  <div className="post-info">
                    <div className="category">
                      <div className="w-dyn-bind-empty"></div>
                    </div>
                    <h3 className="title_news w-dyn-bind-empty"></h3>
                    <div className="btn_read"><div>Read →</div></div>
                  </div>
                </a>
              </div>
            </div>
            <div className="w-dyn-empty"><div>No items found.</div></div>
          </div>
        </div>
        <div className="see-all">
          <a href="/news" className="btn">See all News  →</a>
        </div>
      </div>

      <div style={{ paddingTop: "56.17021276595745%" }} className="video-3 w-video w-embed">
        <iframe
          className="embedly-embed"
          src="https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FXnUM4jaTMTI%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DXnUM4jaTMTI&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FXnUM4jaTMTI%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
          width="940"
          height="528"
          scrolling="no"
          allowFullScreen
          title="30forUs Sizzle"
        ></iframe>
      </div>

      <section className="section holiday-spectacular-locations">
        <p className="road-trip-more-information">
          For more information, contact us at{" "}
          <a href="mailto:info@us-united.org?subject=Holiday%20Spectacular" className="white-text">info@us-united.org</a>
        </p>
      </section>

      <section className="section holiday-spectacular-sponsors-section">
        <div className="unity-seats-header pledge in-action">follow us</div>
        <div className="w-layout-hflex flex-block">
          <div className="w-layout-hflex flex-block-5">
            <a href="https://www.instagram.com/US_United_Org/" target="_blank" className="follow w-inline-block">
              <img src="/images/icn_instagram.svg" loading="lazy" alt="Instagram" className="follow_social" />
            </a>
            <a href="https://www.instagram.com/US_United_Org/" target="_blank" className="link-6">Instagram</a>
          </div>
          <div className="w-layout-hflex flex-block-4">
            <a href="https://www.facebook.com/USUnitedOrg" target="_blank" className="follow w-inline-block">
              <img src="/images/icn_facebook.svg" loading="lazy" alt="Facebook" className="follow_social" />
            </a>
            <a href="http://facebook.com/USUnitedOrg/" target="_blank" className="link-6">Facebook</a>
          </div>
          <div className="w-layout-hflex flex-block-3">
            <a href="https://www.tiktok.com/@us.united" target="_blank" className="follow w-inline-block">
              <img src="/images/tik-tok-logo.svg" loading="lazy" alt="TikTok" className="follow_social" />
            </a>
            <a href="https://www.tiktok.com/@us.united" target="_blank" className="link-6">TikTok</a>
          </div>
          <div className="w-layout-hflex flex-block-2">
            <a href="https://www.tiktok.com/@us.united" target="_blank" className="follow w-inline-block">
              <img src="/images/youtube-svgrepo-com-1.svg" loading="lazy" alt="YouTube" className="follow_social" />
            </a>
            <a href="https://www.youtube.com/@usunitedorg" target="_blank" className="link-6">YouTube</a>
          </div>
        </div>
        <p className="paragraph-4">
          Interested in getting involved as a sponsor? <br />
          Email <a href="mailto:kathi@sharpealliance.com" className="link-7">kathi@sharpealliance.com</a> for more information.
        </p>
      </section>

      {/* TAKE THE PLEDGE — replaces the prior Share to Social / image
          download modal. Brand purple, centered CTA → Unity Hub pledge (bta.us-united.org). */}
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

      <section className="section our-partners">
        <div className="section-header">OUR PARTNERS</div>
        <div className="collection-list-wrapper-4 w-dyn-list">
          <div role="list" className="partner_wrapper w-dyn-items">
            <div role="listitem" className="partner w-dyn-item">
              <img
                data-w-id="16e6d8e9-0ea4-777d-e9e8-92ca18378cc4"
                loading="lazy"
                width="200"
                src=""
                alt=""
                className="logo_partner w-dyn-bind-empty"
              />
            </div>
          </div>
          <div className="w-dyn-empty"><div>No items found.</div></div>
        </div>
      </section>
    </>
  );
}
