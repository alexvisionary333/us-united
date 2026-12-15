import Script from "next/script";
import InitialsAvatar from "../components/InitialsAvatar";
import TeamHeaderCard from "../components/TeamHeaderCard";
import BreakTheAlgorithmHero from "../components/BreakTheAlgorithmHero";
import MovedUnityHero from "../components/MovedUnityHero";
import {
  getManagement,
  getChampions,
  getSiteConfig,
  type Person,
} from "../lib/data";

function TeamMemberCard({ person }: { person: Person }) {
  return (
    <div
      role="listitem"
      className={`member w-dyn-item${person.light_photo ? " member--light" : ""}`}
    >
      <div className="member_link w-inline-block">
        {person.photo ? (
          // Photo is set: render only .bg-img with the real image.
          // .header-bg is omitted because its CSS-default background-image
          // is Webflow's "broken-image X" placeholder SVG which would
          // stack on top of .bg-img (z-index -1) and visually replace
          // the photo. encodeURI percent-encodes spaces/special chars
          // in the filename so CSS url() resolves correctly.
          <div
            className="bg-img"
            style={{ backgroundImage: `url("${encodeURI(person.photo)}")` }}
          />
        ) : (
          // No photo: fall back to the InitialsAvatar instead of the
          // Webflow X placeholder. .header-bg stays omitted; the
          // InitialsAvatar fills the photo region itself.
          <InitialsAvatar name={person.name} />
        )}
        <div className="text-wrapper">
          <div className="name founder">{person.name}</div>
          <div className="role founder">{person.title}</div>
          {person.linkedin ? (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on LinkedIn`}
              className="linkedin-icon"
            >
              <img
                src="/images/linkedin.svg"
                loading="lazy"
                alt="LinkedIn"
                className="linkedin-img"
              />
            </a>
          ) : null}
          {person.instagram ? (
            <a
              href={person.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on Instagram`}
              className="linkedin-icon"
            >
              <img
                src="/images/icn_instagram.svg"
                loading="lazy"
                alt="Instagram"
                className="linkedin-img"
              />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const wEmbedStyle = `
/* The "UNITY Starts With US" overlay starts translated far off-screen
   (Webflow IX2) and was widening the page on phones, pushing the menu
   button out of view. Clip it to its own section. */
.section.logo-entrance {
overflow-x: clip;
}
/* Light-background photos (light_photo in the data): white areas turn grey
   so the white name/title text reads, while the photo's darks stay strong. */
.member.member--light {
background-color: #8f8f8f;
}
.member.member--light .bg-img {
mix-blend-mode: multiply;
}
/* Champions title card spans two columns (not on single-column phones)
   when the champion count needs it to fill rows evenly (add the wide prop to the
   US UNITED CHAMPIONS header card). With 11 champions it isn't needed. */
@media only screen and (min-width: 480px) {
.team-grid .member--wide {
grid-column: span 2;
}
}
/* Phones only: give stacked headings room so they don't run into the
   next block. Desktop/tablet layouts are untouched. */
@media only screen and (max-width: 767px) {
#unity-seats.section.unity-seats-unity {
height: auto;
min-height: 80vh;
padding-bottom: calc(25vw + 24px);
}
#unity-seats .form-logo-wrapper {
margin-bottom: 32px;
}
#unity-seats .unity-seats-sub-header {
margin-top: 8px;
margin-bottom: 16px;
}
[id="30-for-us"] .heading-10._30-for-us {
margin-bottom: 28px;
}
[id="30-for-us"] .text-block-11 {
padding-left: 20px;
padding-right: 20px;
}
#careers .section-header.small-careers {
padding-left: 29px;
}
}
.text-outline {
-webkit-text-stroke-width: 2px;
}
.outline-black {
-webkit-text-stroke-color: #000000;
}
.outline-white {
-webkit-text-stroke-color: #ffffff;
}
.unity:hover .outline-white {
-webkit-text-stroke-color: #6624EE;
}
.action:hover .outline-black {
-webkit-text-stroke-color: #C0BFAE;
}
.everywhere:hover .outline-black {
-webkit-text-stroke-color: #E84728;
}
/* Extra small devices (phones, 600px and down) */
@media only screen and (max-width: 600px) {
.text-outline {
-webkit-text-stroke-width: 1px;
}
}
/*{
border: .5px solid red;
}
`;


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

const lightbox1Json = `{
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=Tp-3i0zJi1k",
      "originalUrl": "https://www.youtube.com/watch?v=Tp-3i0zJi1k",
      "width": 940,
      "height": 528,
      "thumbnailUrl": "https://i.ytimg.com/vi/Tp-3i0zJi1k/hqdefault.jpg",
      "html": "<iframe class=\\"embedly-embed\\" src=\\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FTp-3i0zJi1k%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DTp-3i0zJi1k&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FTp-3i0zJi1k%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube\\" width=\\"940\\" height=\\"528\\" scrolling=\\"no\\" title=\\"YouTube embed\\" frameborder=\\"0\\" allow=\\"autoplay; fullscreen; encrypted-media; picture-in-picture;\\" allowfullscreen=\\"true\\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}`;

const lightbox2Json = `{
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=AbqlYXNAOu4",
      "originalUrl": "https://www.youtube.com/watch?v=AbqlYXNAOu4",
      "width": 940,
      "height": 528,
      "thumbnailUrl": "https://i.ytimg.com/vi/AbqlYXNAOu4/hqdefault.jpg",
      "html": "<iframe class=\\"embedly-embed\\" src=\\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FAbqlYXNAOu4%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DAbqlYXNAOu4&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FAbqlYXNAOu4%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube\\" width=\\"940\\" height=\\"528\\" scrolling=\\"no\\" title=\\"YouTube embed\\" frameborder=\\"0\\" allow=\\"autoplay; fullscreen; encrypted-media; picture-in-picture;\\" allowfullscreen=\\"true\\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}`;

const vimeoScript = `
var iframe = document.querySelector('iframe');
var player = new Vimeo.Player(iframe);
var options = { controls: true };
$('.logo-wrapper').click(function() {
  player.play().then(function() {
  }).catch(function(error) {
    switch (error.name) {
      case 'PasswordError':
        break;
      case 'PrivacyError':
        break;
      default:
        break;
    }
  });
  $(".logo-wrapper").fadeOut( "slow" );
  console.log('Play');
});
player.on('ended', function() {
  $(".logo-wrapper").fadeIn( "slow" );
  console.log('Finished.');
});
player.on('pause', function() {
  $(".logo-wrapper").fadeIn( "slow" );
  console.log('paused the User!');
});
`;

export default function Home() {
  const management = getManagement();
  const champions = getChampions();
  const cfg = getSiteConfig()["30_for_us"];
  const btaCfg = getSiteConfig().break_the_algorithm;
  const showBtaHero = btaCfg.show_homepage_hero;
  const nextSession = `NEXT SESSION: ${cfg.next_session_date}, ${cfg.next_session_time_edt} / ${cfg.next_session_time_cdt} / ${cfg.next_session_time_mdt} or ${cfg.next_session_time_pdt}`;
  return (
    <>
      <div className="w-embed">
        <style dangerouslySetInnerHTML={{ __html: wEmbedStyle }} />
      </div>

      {showBtaHero ? <BreakTheAlgorithmHero /> : null}

      {showBtaHero ? (
        <MovedUnityHero pledgeUrl={btaCfg.pledge_url} />
      ) : (
      <>

      <section id="home" className="section logo-entrance">
        <div className="logo_wrapper">
          <div
            data-preserve-aspect-ratio="xMidYMid slice"
            data-w-id="608ec0fa-943a-291c-c65a-3c4e9bb95da4"
            data-is-ix2-target="1"
            className="logo_animation"
            data-animation-type="lottie"
            data-src="/documents/logo_entrance_03.json"
            data-loop="0"
            data-direction="1"
            data-autoplay="0"
            data-renderer="svg"
            data-default-duration="4"
            data-duration="0"
            data-loading="eager"
            data-ix2-initial-state="0"
          ></div>
        </div>
        <div
          data-w-id="68fa4c28-aca0-7982-d039-6c30b4f13070"
          className="w-layout-grid grid is_absolut"
        >
          <div id="w-node-_68fa4c28-aca0-7982-d039-6c30b4f13071-9e35d725"></div>
          <div>
            <h1 className="heading-14">
              UNITY <span className="text-outline outline-white">Starts</span> With US.
            </h1>
            <a href={btaCfg.pledge_url} target="_blank" rel="noopener noreferrer" className="button button-cta w-button">
              Take the unity Pledge
            </a>
          </div>
        </div>
      </section>

      <section
        data-w-id="d4710012-fe2e-52ab-380d-90512858ac18"
        className="section start auto-height"
      >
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

      <section
        data-w-id="64a7e85f-4d96-6dc4-8883-b31941582186"
        className="section start-tablet"
      >
        <div className="w-layout-grid grid-tablet">
          <div
            id="w-node-_64a7e85f-4d96-6dc4-8883-b31941582188-9e35d725"
            className="grid-block hidden_mobile"
          ></div>
          <div className="grid-block">
            <h1 className="heading-14">
              UNITY <span className="text-outline outline-white">starts</span> with us.
            </h1>
            <div className="logos-wrapper">
              <div className="logo-div">
                <img src="/images/concert-logo.svg" loading="lazy" alt="Voice of Unity Concert" />
              </div>
              <div className="logo-div">
                <img src="/images/30-for-us-logo.svg" loading="lazy" alt="30 For US" />
              </div>
            </div>
          </div>
        </div>
      </section>

      </>
      )}

      <section
        id="our-mission"
        data-w-id="f5618293-276b-5804-d5ab-55ad832e02fe"
        className="section mission-home"
      >
        <div className="section-header">OUR MISSION</div>
        <div className="container w-container">
          <h2
            data-w-id="f5618293-276b-5804-d5ab-55ad832e0302"
            style={{ opacity: 0 }}
          >
            <span className="text-outline outline-white">America</span>{" "}
            <span>IS</span>{" "}
            <span
              data-w-id="f5618293-276b-5804-d5ab-55ad832e0309"
              style={{ opacity: 0 }}
              className="text-outline outline-white"
            >
              Worth <br />
              Fighting
            </span>{" "}
            <span>For</span>
          </h2>
          <div className="p-container">
            <p
              data-w-id="f5618293-276b-5804-d5ab-55ad832e0311"
              style={{ opacity: 0 }}
            >
              US United is a movement for unity that aims to build bridges and
              break down barriers in a divisive world.
            </p>
          </div>
        </div>
      </section>

      <section
        id="unity-seats"
        className="section unity-seats-unity"
        style={{
          backgroundImage:
            'url("/images/uploads/unity-seats/Unity%20seats%20football.webp")',
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="overlay_2"></div>
        <h2 className="unity-seats-header">
          UNITY SEATS<br />
          Sports + music bring us together and demonstrate the power of unity
        </h2>
        <div className="form-logo-wrapper">
          <div className="content-wrapper">
            <p className="cap-paragraph">
              We have partnered with teams and leagues to bring strangers
              together in seats at games across the Country
            </p>
            <div className="caption">drop your email for priority updates</div>
            <div
              data-klaviyo-list-id="Syc7DD"
              className="form-block---concert w-form"
            >
              <form
                id="wf-form-Join-the-Concert"
                name="wf-form-Join-the-Concert"
                data-name="Join the Concert"
                method="POST"
                action="/api/email-signup"
                data-klaviyo-list-id="VGEWxh"
                className="concert-form"
                data-wf-page-id="60ed5f372f8585cd9e35d725"
                data-wf-element-id="edd18b59-ed23-6a31-2089-8cf67c87c715"
              >
                <input
                  className="input zip-code_2 w-input"
                  maxLength={256}
                  name="zip"
                  data-name="zip"
                  placeholder="Zip Code"
                  type="text"
                  id="zip"
                  required
                />
                <input
                  className="input email_2 w-input"
                  maxLength={256}
                  name="email"
                  data-name="email"
                  placeholder="Email Address"
                  type="email"
                  id="email-8"
                  required
                />
                <input
                  type="submit"
                  data-wait="..."
                  className="submit_2 w-button"
                  value="get on the list"
                />
              </form>
              <div className="success-message w-form-done">
                <div
                  data-is-ix2-target="1"
                  className="lottie-animation"
                  data-w-id="edd18b59-ed23-6a31-2089-8cf67c87c71b"
                  data-animation-type="lottie"
                  data-src="/documents/icn_check.json"
                  data-loop="0"
                  data-direction="1"
                  data-autoplay="0"
                  data-renderer="svg"
                  data-default-duration="3.036369579362504"
                  data-duration="0"
                  data-loading="eager"
                ></div>
                <div className="success-trigger"></div>
                <p>
                  Thank you for joining US United! Your details have been
                  received!
                </p>
              </div>
              <div className="form-success-error w-form-fail">
                <div>
                  Oops! Something went wrong while adding your details. Please
                  try again.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="unity-seats-sub-header">
          the america 250 sports unity tour
        </div>
        {/* z-index lifts the link above .overlay_2 (z-index 1) which
            covers the whole section and otherwise swallows clicks. */}
        <div className="see-all" style={{ zIndex: 3 }}>
          <a
            href="/unity-seats"
            className="btn"
            style={{ position: "relative", zIndex: 3 }}
          >
            Learn more about Unity Seats  →
          </a>
        </div>
      </section>

      {/* On mobile the two .section.video children stack vertically
          (.videos-wrapper { flex-direction: column } at ≤767px) but
          the brand CSS doesn't put any gap between them or any padding
          around the stack. Scoped media-query rule below adds a small
          gap and ensures each video uses its native height (the YouTube
          iframe column needs an explicit aspect-ratio when stacked since
          its inner iframe is position:absolute). */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 767px) {
              .videos-wrapper.home-videos {
                gap: 16px;
                padding-bottom: 16px;
              }
              .videos-wrapper.home-videos > .section.video {
                width: 100%;
                height: auto;
                aspect-ratio: 16 / 9;
                min-height: 0;
              }
            }
          `,
        }}
      />
      <div className="videos-wrapper home-videos">
        {/* LEFT — US United Overview YouTube embed (replaces the prior
            us_united_poster.jpg lightbox). Wrapped in the same
            .section.video column so the two-column layout doesn't shift;
            iframe is absolute-positioned to fill the column. */}
        <div className="section video" style={{ position: "relative" }}>
          <div className="overlay-video"></div>
          <iframe
            src="https://www.youtube.com/embed/P1QE9_zJiak"
            title="US United Overview"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: 0,
              zIndex: 2,
            }}
          />
        </div>
        <div className="section video">
          <div className="btn_trailer"></div>
          <div className="overlay-video"></div>
          <img
            src="/images/sddefault.jpg"
            loading="lazy"
            sizes="100vw"
            srcSet="/images/sddefault-p-500.jpg 500w, /images/sddefault.jpg 640w"
            alt="Watch the US United story"
            className="video-thumbnail"
          />
          <a href="#" className="video-unity w-inline-block w-lightbox">
            <img
              src="https://uploads-ssl.webflow.com/6031208f0f36e89ea9d3a536/6032e28d143e8e31a8cc1fc5_icn_play.svg"
              loading="lazy"
              alt="Play video"
              className="image-2"
            />
            <script
              type="application/json"
              className="w-json"
              dangerouslySetInnerHTML={{ __html: lightbox2Json }}
            />
          </a>
        </div>
      </div>

      <div
        id="news"
        data-w-id="b172d0f6-bc19-576b-ef44-57c286a0fc94"
        className="section news"
      >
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
                    <img
                      src=""
                      loading="lazy"
                      alt=""
                      className="img_feature w-dyn-bind-empty"
                    />
                  </div>
                  <div className="post-info">
                    <div className="category">
                      <div className="w-dyn-bind-empty"></div>
                    </div>
                    <h3 className="title_news w-dyn-bind-empty"></h3>
                    <div className="btn_read">
                      <div>Read →</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="w-dyn-empty">
              <div>No items found.</div>
            </div>
          </div>
        </div>
        <div className="see-all">
          <a href="/news" className="btn">
            See all News  →
          </a>
        </div>
      </div>

      <div id="what-we-do" className="section what-we-do">
        <div className="section-header small-black">WHAT WE DO</div>
        <h2
          data-w-id="23471c26-22c1-d8c4-5d4e-d2f61f88ae92"
          style={{ opacity: 0 }}
          className="heading-disrupting"
        >
          <span>We are</span> disrupting <span>discord with:</span>
        </h2>
        <div className="unity-wrapper">
          <a
            data-w-id="23471c26-22c1-d8c4-5d4e-d2f61f88ae99"
            style={{ opacity: 0 }}
            href="https://us-united-org.myshopify.com/"
            target="_blank"
            className="unity everywhere w-inline-block"
          >
            <div className="unity-title">
              UNITY<br />
              <span className="text-outline outline-black">EVERYWHERE</span>
            </div>
            <div className="unity-link">
              Share and Wear our iconic Brand and Products →
            </div>
          </a>
          <a
            data-w-id="23471c26-22c1-d8c4-5d4e-d2f61f88aea1"
            style={{ opacity: 0 }}
            href="/social-channels"
            className="unity voice w-inline-block"
          >
            <div className="unity-title">
              <span className="text-outline outline-white">
                UNITY<br />‍
              </span>
              CHANNELS
            </div>
            <div className="unity-link">Engage with us on social media →</div>
          </a>
        </div>
        <div className="unity-wrapper no-padding-top">
          <a
            data-w-id="fb730f8f-a05a-95e8-1095-4bdd07d16213"
            style={{ opacity: 0 }}
            href="/unity-events"
            className="unity action w-inline-block"
          >
            <div className="unity-title">
              UNITY<br />
              <span className="text-outline outline-black">EVENTS</span>
            </div>
            <div className="unity-link">Join our Grassroots Activation →</div>
          </a>
          <a
            data-w-id="fb730f8f-a05a-95e8-1095-4bdd07d1621b"
            style={{ opacity: 0 }}
            href="/unity-seats"
            className="unity unity-seats w-inline-block"
          >
            <div className="unity-title">
              <span className="text-outline outline-white">UNITY SEATS</span>
            </div>
            <div className="unity-link">
              Unity got me great seats, division left me home→
            </div>
          </a>
        </div>
      </div>

      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <img
            src="/images/usunited_logo_updated.svg"
            loading="lazy"
            width="448"
            alt="US United"
            className="image-12"
          />
          <h1 className="heading-10 _30-for-us">
            Take just 30 minutes.<br />
            Once a month.<br />
            <span className="outline">Join the conversation.</span>
          </h1>
          <div className="herobuttoncontainer">
            <a
              href="https://us-united.webflow.io/30-for-us#join-the-conversation"
              className="download-btn w-button"
            >
              Learn More
            </a>
            <a href="/30-for-us/events" className="download-btn w-button">
              Join The Call
            </a>
          </div>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">
            join us
          </a>
        </div>
        <div className="text-block-11 text-block-12 text-block-13 text-block-14">
          <strong>{nextSession}</strong>
        </div>
      </section>

      <div
        style={{ paddingTop: "56.17021276595745%" }}
        className="w-video w-embed"
      >
        <iframe
          className="embedly-embed"
          src="https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FXnUM4jaTMTI%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DXnUM4jaTMTI&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FXnUM4jaTMTI%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
          scrolling="no"
          allowFullScreen
          title="30forUs Sizzle"
        ></iframe>
      </div>

      <section id="who-we-are-2" className="section who-we-are-_-new">
        <div className="div-block-7">
          <div className="team-collection padding-bottom w-dyn-list">
            <div role="list" className="team-grid w-dyn-items">
              <TeamHeaderCard heading="MANAGEMENT & BOARD" />
              {management.map((person) => (
                <TeamMemberCard key={person.name} person={person} />
              ))}
            </div>
          </div>
        </div>

        <div className="div-block-7">
          <div className="team-collection padding-bottom w-dyn-list">
            <div role="list" className="team-grid w-dyn-items">
              <TeamHeaderCard heading="US UNITED CHAMPIONS" />
              {champions.map((person) => (
                <TeamMemberCard key={person.name} person={person} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="our-partners" className="section our-partners">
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
          <div className="w-dyn-empty">
            <div>No items found.</div>
          </div>
        </div>
      </section>

      <section id="careers" className="section careers">
        <div className="section-header small-careers">CAREERS</div>
        <div className="container w-container">
          <h2
            data-w-id="d4ae1360-1413-0692-7ff8-33503e33848f"
            style={{ opacity: 0 }}
          >
            Work with US!
          </h2>
          <div className="p-container">
            <p
              data-w-id="bdd6dc36-fe4d-ed44-c539-f3812ad2922f"
              style={{ opacity: 0 }}
            >
              Us United is a fast-paced, entrepreneurial, and high-performance
              environment. Our team works hard, runs toward the fire always,
              and checks their egos at the door. We value and seek applicants
              who are passionate about unity, excited by the challenge and
              ready to put their professional skills to work with an amazingly
              talented and committed team. Contact{" "}
              <a href="mailto:jobs@us-united.org" className="link-3">
                jobs@us-united.org
              </a>
              <span> </span>to express interest/send your resume.
            </p>
            <p
              data-w-id="6d86b551-a3ee-91da-2275-dece8ca47e49"
              style={{ opacity: 0 }}
              className="p-small"
            >
              Us United is an equal opportunity/affirmative action employer and
              encourages submissions from all qualified applicants regardless
              of race, sex, gender identity, age, disability, religion,
              national origin, sexual orientation, veteran status or record of
              arrest or conviction. We are committed to diversity, equity, and
              inclusion, and strive for a workforce that reflects the
              population that we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Vimeo player API (homepage logo-wrapper click-to-play) */}
      <Script
        src="https://player.vimeo.com/api/player.js"
        strategy="afterInteractive"
      />
      <Script
        id="vimeo-logo-click"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: vimeoScript }}
      />
    </>
  );
}
