import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unity Pledge",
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

const lightboxJson = `{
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

const modalAnalyticsScript = `
  function sendGAEvent(eventCategory, eventAction, eventLabel) {
    if (typeof gtag === "function") {
      gtag("event", eventAction, {
        event_category: eventCategory,
        event_label: eventLabel,
      });
    } else {
      console.warn("Google Analytics (gtag.js) is not loaded. Event tracking is disabled.");
    }
  }
  document.addEventListener("click", function (event) {
    const clickedElement = event.target;
    const analyticsData = clickedElement.dataset.analyticsEvent;
    if (analyticsData) {
      const [eventAction, eventCategory, eventLabel] = analyticsData.split(",").map((item) => item.trim().replace(/'/g, ""));
      sendGAEvent(eventCategory, eventAction, eventLabel);
      console.log("Hit download image button");
    }
  });
  const body = document.querySelector("body");
  const modalTriggers = document.querySelectorAll(".modal-trigger");
  modalTriggers.forEach(btn => {
    btn.addEventListener("click", () => {
      body.style.overflow = 'hidden';
    });
  });
  const closeModalBtns = document.querySelectorAll(".modal-close-button");
  closeModalBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      body.style.overflow = 'auto';
    });
  });
  const modalOverlays = document.querySelectorAll(".overlay-modal");
  modalOverlays.forEach(overlay => {
    const modalWrapper = overlay.closest(".modal");
    const closeBtn = modalWrapper.querySelector(".modal-close-button");
    overlay.addEventListener("click", () => {
      closeBtn.click();
    });
  });
`;

export default function UnityPledgePage() {
  return (
    <>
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
              alt=""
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
            id="w-node-_64a7e85f-4d96-6dc4-8883-b31941582188-c28bcb86"
            className="grid-block hidden_mobile"
          ></div>
          <div className="grid-block">
            <h1 className="heading-14">
              UNITY <span className="text-outline outline-white">starts</span> with us.
            </h1>
            <div className="logos-wrapper">
              <div className="logo-div">
                <img src="/images/concert-logo.svg" loading="lazy" alt="" />
              </div>
              <div className="logo-div">
                <img src="/images/30-for-us-logo.svg" loading="lazy" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section concert-unity unity-pledge">
        <div className="overlay_2"></div>
        <h2 className="concert-header pledge">
          Become a unifier<br />
          Take The Unity Pledge
        </h2>
      </section>

      <div className="videos-wrapper margin-top test">
        <div className="section video pledge">
          <p className="cap-paragraph pledge">
            I pledge to be a Unifier by seeking common ground and embracing UNITY over division
          </p>
        </div>
        <div className="section video no-padding">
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
              dangerouslySetInnerHTML={{ __html: lightboxJson }}
            />
          </a>
        </div>
      </div>

      <div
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
                    <img src="" loading="lazy" alt="" className="img_feature w-dyn-bind-empty" />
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
          <a href="/news" className="btn">See all News  →</a>
        </div>
      </div>

      <div
        style={{ paddingTop: "56.17021276595745%" }}
        className="video-3 w-video w-embed"
      >
        <iframe
          className="embedly-embed"
          src="https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FXnUM4jaTMTI%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DXnUM4jaTMTI&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FXnUM4jaTMTI%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
          scrolling="no"
          allowFullScreen
          title="30forUs Sizzle"
        ></iframe>
      </div>

      <section className="section who-we-are-_-new">
        <div className="concert-header pledge in-action">Unity Pledge in Action</div>
        <div className="news-collection margins">
          <div className="news-list">
            <div className="news-item">
              <div className="thumb_feature-image">
                <div className="gradient"></div>
                <img
                  sizes="60px"
                  loading="lazy"
                  width="60"
                  src="/images/IMG_4608.jpeg"
                  alt=""
                  srcSet="/images/IMG_4608-p-500.jpeg 500w, /images/IMG_4608-p-800.jpeg 800w, /images/IMG_4608-p-1080.jpeg 1080w, /images/IMG_4608.jpeg 1300w"
                  className="img_feature"
                />
              </div>
              <div className="post-info">
                <a
                  href="#"
                  data-w-id="a65ef164-0862-17bb-80a4-ef7a3eede304"
                  className="button modal-trigger w-button"
                >
                  Share to social
                </a>
              </div>
            </div>
            <div className="news-item">
              <div className="thumb_feature-image">
                <div className="gradient"></div>
                <img
                  sizes="60px"
                  loading="lazy"
                  width="60"
                  src="/images/3.png"
                  alt=""
                  srcSet="/images/3-p-500.png 500w, /images/3-p-800.png 800w, /images/3.png 1024w"
                  className="img_feature"
                />
              </div>
              <div className="post-info">
                <a href="/30-for-us" className="button w-button">join 30 for us</a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-layout-blockcontainer modal w-container">
          <div className="w-layout-blockcontainer overlay-modal w-container"></div>
          <div
            style={{
              WebkitTransform:
                "translate3d(0, -35%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              MozTransform:
                "translate3d(0, -35%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              msTransform:
                "translate3d(0, -35%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              transform:
                "translate3d(0, -35%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              opacity: 0,
            }}
            className="w-layout-blockcontainer modal-wrapper w-container"
          >
            <div className="w-layout-hflex modal-header">
              <a
                data-w-id="dc025ec6-882c-89b0-af26-ba34f52e9a16"
                href="#"
                className="modal-close-button w-inline-block"
              >
                <img
                  src="/images/close-icon.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/close-icon-p-500.png 500w, /images/close-icon.png 512w"
                  alt=""
                  className="close-icon"
                />
              </a>
            </div>
            <h1 className="modal-heading"><strong>Share Your Pledge! 🗣️</strong></h1>
            <p className="modal-paragraph modal-description">
              <strong className="bold-text">Become a Unifier and share your pledge on social media. Follow these easy steps:</strong>
            </p>
            <div className="w-layout-blockcontainer modal-description w-container">
              <p className="modal-paragraph">
                1.Download Pledge PNG onto your desktop or save to your phone’s Photos.<br />‍<br />
                2. Post to Instagram, Facebook and/or Tiktok and tag <strong>@us_united_org</strong>.<br />‍<br />
                3. BONUS: Continue to be a Unifier by sharing unity stories and moments on your socials and tag <strong>@us_united_org</strong>
              </p>
            </div>
            <h2 className="modal-subheading">Pick Your Pledge Image</h2>
            <div className="w-layout-grid modal-grid">
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/2-image.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/2-image-p-500.png 500w, /images/2-image-p-800.png 800w, /images/2-image.png 951w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=1OorBQz6Ddbc2AKSWUqD23KkXg0XO6Q3B"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/3-image.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/3-image-p-500.png 500w, /images/3-image-p-800.png 800w, /images/3-image.png 968w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=1PzKwcfwaG8YxPjeUH50H06WL5M-9vvW_"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/5-image.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/5-image-p-500.png 500w, /images/5-image-p-800.png 800w, /images/5-image.png 963w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=1nI7XFzN-pxfksXGgomDfiLhMTsr_Lr3y"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/6-image.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/6-image-p-500.png 500w, /images/6-image-p-800.png 800w, /images/6-image.png 952w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=1mq8_9LYfdYpt1L14HaQtZynpKAlW3hCU"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
            </div>
            <div className="code-embed w-embed w-script">
              <Script
                id="modal-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{ __html: modalAnalyticsScript }}
              />
            </div>
          </div>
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
          <div className="w-dyn-empty">
            <div>No items found.</div>
          </div>
        </div>
      </section>
    </>
  );
}
