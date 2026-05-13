import Script from "next/script";
import type { Metadata } from "next";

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

const modalAnalyticsScript = `
  function sendGAEvent(eventCategory, eventAction, eventLabel) {
    if (typeof gtag === "function") {
      gtag("event", eventAction, { event_category: eventCategory, event_label: eventLabel });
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
    btn.addEventListener("click", () => { body.style.overflow = 'hidden'; });
  });
  const closeModalBtns = document.querySelectorAll(".modal-close-button");
  closeModalBtns.forEach(btn => {
    btn.addEventListener("click", () => { body.style.overflow = 'auto'; });
  });
  const modalOverlays = document.querySelectorAll(".overlay-modal");
  modalOverlays.forEach(overlay => {
    const modalWrapper = overlay.closest(".modal");
    const closeBtn = modalWrapper.querySelector(".modal-close-button");
    overlay.addEventListener("click", () => { closeBtn.click(); });
  });
`;

const proclamationLightboxJson = `{
  "items": [],
  "group": ""
}`;

export default function NationalUnityDayPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: headStyle }} />

      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <h1 className="heading-10 _30-for-us">National Unity Day</h1>
          <div className="text-block-11 text-block-12 text-block-13 text-block-14">
            Mark your calendars. Saturday December 13th, 2025 is National Unity Day! We are asking everyone to come together, celebrate our shared humanity, and <br /><br />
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
                src="/images/national-unity-day-logo.png"
                loading="lazy"
                width="Auto"
                height="400"
                alt=""
                {...({ downloa: "national-unity-day-logo.png" } as Record<string, string>)}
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

      <section className="section who-we-are-_-new">
        <div className="unity-seats-header pledge in-action">Unity Pledge in Action</div>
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
                <a href="#" data-w-id="f9758033-2e25-1bf0-cac8-78ce00fc75b4" className="button modal-trigger w-button">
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
                  src="/images/pledge4.png"
                  alt=""
                  srcSet="/images/pledge4-p-500.png 500w, /images/pledge4-p-800.png 800w, /images/pledge4.png 1024w"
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
              opacity: 0,
              WebkitTransform: "translate3d(0, -50%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              MozTransform: "translate3d(0, -50%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              msTransform: "translate3d(0, -50%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
              transform: "translate3d(0, -50%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
            }}
            className="w-layout-blockcontainer modal-wrapper w-container"
          >
            <div className="w-layout-hflex modal-header">
              <a data-w-id="f9758033-2e25-1bf0-cac8-78ce00fc75c1" href="#" className="modal-close-button w-inline-block">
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
                  src="/images/pledge1.jpg"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/WhatsApp-Image-2025-08-05-at-17.46.10_f3dca0a2-p-500.jpg 500w, /images/WhatsApp-Image-2025-08-05-at-17.46.10_f3dca0a2-p-800.jpg 800w, /images/WhatsApp-Image-2025-08-05-at-17.46.10_f3dca0a2-p-1080.jpg 1080w, /images/pledge1.jpg 1600w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=12efDFncb0eVHGhtjJzjiOSPd-xGwXUJz"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/pledge2.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/pledge2-p-500.png 500w, /images/pledge2-p-800.png 800w, /images/pledge2.png 809w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=185WKg2qoWr7uYPcFMK3cNmPkk4KuaL0O"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/pledge3.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/pledge3-p-500.png 500w, /images/pledge3-p-800.png 800w, /images/pledge3.png 1024w"
                  alt=""
                  className="modal-social-thumbnail"
                />
                <a
                  data-analytics-event="Hit Download to Post Button"
                  href="https://drive.google.com/uc?export=download&id=1R8htyau3SmGE3rXSw7A_HdkYwttyDUvi"
                  target="_blank"
                  className="button modal-cta"
                >
                  Download
                </a>
              </div>
              <div className="w-layout-blockcontainer modal-grid-element w-container">
                <img
                  src="/images/pledge4_1.png"
                  loading="lazy"
                  sizes="100vw"
                  srcSet="/images/pledge4_1-p-500.png 500w, /images/pledge4_1-p-800.png 800w, /images/pledge4_1.png 806w"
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
              alt=""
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
