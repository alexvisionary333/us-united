import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Press",
};

export default function PressPage() {
  return (
    <section id="news" className="section press">
      <div className="section-header">PRESS</div>
      <div className="news-collection w-dyn-list">
        <div role="list" className="news-list w-dyn-items">
          <div role="listitem" className="collection-item-2 w-dyn-item">
            <a
              data-w-id="5ef62f4f-acf7-4452-e086-58133b46a5ec"
              style={{ opacity: 0 }}
              href="#"
              className="press-link w-inline-block"
            >
              <img
                alt=""
                loading="lazy"
                width="60"
                src=""
                className="news-image w-dyn-bind-empty"
              />
              <div className="press-detaild">
                <div className="news-date w-dyn-bind-empty"></div>
                <h3 className="heading-5 w-dyn-bind-empty"></h3>
                <div className="source-wrapper">
                  <div className="text-block-4">Via</div>
                  <div className="source w-dyn-bind-empty"></div>
                </div>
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
      <div className="fixed-buttons">
        <a href="#footer" className="btn_fixed join w-button">join us</a>
      </div>
      <div className="fixed-buttons">
        <a href="#footer" className="btn_fixed join w-button">join us</a>
      </div>
      <div className="stay-connected">
        <img src="/images/stay-connected.svg" loading="lazy" alt="" className="image-11" />
        <a
          href="https://www.tiktok.com/@us_united?_t=8jh1npCRGpa&_r=1"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/tik-tok-logo.svg" loading="lazy" alt="" className="icn_social" />
        </a>
        <a
          href="https://www.facebook.com/USUnitedOrg"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/icn_facebook.svg" loading="lazy" alt="Facebook" className="icn_social" />
        </a>
        <a
          href="https://www.instagram.com/US_United_Org/"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/icn_instagram.svg" loading="lazy" alt="Instagram" className="icn_social" />
        </a>
        <a
          href="https://twitter.com/US_United_Org"
          target="_blank"
          className="btn_social w-inline-block"
        >
          <img src="/images/x-logo.svg" loading="lazy" alt="" className="icn_social" />
        </a>
      </div>
    </section>
  );
}
