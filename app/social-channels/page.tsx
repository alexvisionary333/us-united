import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Channels",
};

export default function SocialChannelsPage() {
  return (
    <>
      <section className="section social-channels">
        <div className="heading-div">
          <h2 className="unity-heading">unity channels</h2>
          <img src="/images/arrow.svg" loading="lazy" alt="" aria-hidden="true" className="arrow" />
        </div>
        <div className="w-layout-grid grid-2">
          <a
            id="w-node-_8fb32021-6e7b-56ed-e17c-0be97b9ad7da-418fa424"
            href="https://www.tiktok.com/@us_united?_t=8jh1npCRGpa&_r=1"
            target="_blank"
            className="social-card w-inline-block"
          >
            <img src="/images/tik-tok-logo.svg" loading="lazy" alt="TikTok" className="icn_social-copy" />
          </a>
          <a
            id="w-node-_72485e37-6dda-82ff-49a3-4fc9be6733af-418fa424"
            href="https://www.facebook.com/USUnitedOrg"
            target="_blank"
            className="social-card w-inline-block"
          >
            <img src="/images/icn_facebook.svg" loading="lazy" alt="Facebook" className="icn_social-copy" />
          </a>
          <a
            id="w-node-_521cc967-7958-27b9-f11b-fe37375442ce-418fa424"
            href="https://www.instagram.com/US_United_Org/"
            target="_blank"
            className="social-card w-inline-block"
          >
            <img src="/images/icn_instagram.svg" loading="lazy" alt="Instagram" className="icn_social-copy" />
          </a>
          <a
            id="w-node-ae741bd0-5847-5e0a-7317-85eaf678df1b-418fa424"
            href="https://twitter.com/US_United_Org"
            target="_blank"
            className="social-card w-inline-block"
          >
            <img src="/images/x-logo.svg" loading="lazy" alt="X (Twitter)" className="icn_social-copy" />
          </a>
        </div>
      </section>
      <section id="press" className="section press">
        <div className="section-header">PRESS</div>
        <div className="news-collection w-dyn-list">
          <div role="list" className="press-list w-dyn-items">
            <div role="listitem" className="collection-item-2 w-dyn-item">
              <a
                data-w-id="8aae53d4-d40b-4776-b5dd-cbcbfb9231fb"
                style={{ opacity: 0 }}
                href="#"
                className="press-link w-inline-block"
              >
                <img alt="" loading="lazy" width="60" src="" className="news-image w-dyn-bind-empty" />
                <div className="press-detaild">
                  <div className="news-date w-dyn-bind-empty"></div>
                  <h3 className="title_press w-dyn-bind-empty"></h3>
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
        <div className="see-all">
          <a href="/press" className="btn">
            See all Press  →
          </a>
        </div>
      </section>
    </>
  );
}
