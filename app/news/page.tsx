import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News",
};

export default function NewsPage() {
  return (
    <section id="news" className="section news-page">
      <div className="section-header">NEWS</div>
      <div className="news-collection w-dyn-list">
        <div role="list" className="news-list w-dyn-items w-row">
          <div role="listitem" className="news-item w-dyn-item w-col w-col-6">
            <a
              data-w-id="5ef62f4f-acf7-4452-e086-58133b46a5ec"
              style={{ opacity: 0 }}
              href="#"
              className="news-item-link w-inline-block"
            >
              <div className="thumb_feature-image">
                <div className="gradient"></div>
                <img
                  alt=""
                  loading="lazy"
                  width="60"
                  src=""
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
    </section>
  );
}
