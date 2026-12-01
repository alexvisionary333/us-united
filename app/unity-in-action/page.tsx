import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "Unity in Action",
};

const lightboxJson = `{
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=aghwdl0H3Xw",
      "originalUrl": "https://www.youtube.com/watch?v=aghwdl0H3Xw",
      "width": 940,
      "height": 528,
      "thumbnailUrl": "https://i.ytimg.com/vi/aghwdl0H3Xw/hqdefault.jpg",
      "html": "<iframe class=\\"embedly-embed\\" src=\\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2Faghwdl0H3Xw%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Daghwdl0H3Xw&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2Faghwdl0H3Xw%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube\\" width=\\"940\\" height=\\"528\\" scrolling=\\"no\\" title=\\"YouTube embed\\" frameborder=\\"0\\" allow=\\"autoplay; fullscreen; encrypted-media; picture-in-picture;\\" allowfullscreen=\\"true\\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}`;

export default function UnityInActionPage() {
  const cfg = getSiteConfig()["30_for_us"];
  return (
    <>
      <section id="start" className="section hero">
        <div className="container w-container">
          <h1 data-w-id="82c6540d-0b0a-e430-699d-4ad6ffcf974c" style={{ opacity: 0 }} className="center-text">
            Join Team US
          </h1>
        </div>
      </section>
      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <img src="/images/usunited_logo_updated.svg" loading="lazy" width="448" alt="US United" className="image-12" />
          <h1 className="heading-10 _30-for-us">
            Take just 30 minutes.<br />
            Once a month.<br />
            <span className="outline">Join the conversation.</span>
          </h1>
          <div className="herobuttoncontainer">
            <a href="https://us-united.webflow.io/30-for-us#join-the-conversation" className="download-btn w-button">
              Learn More
            </a>
            <a href="/30-for-us/events" className="download-btn w-button">Join The Call</a>
          </div>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
        <div className="text-block-11 text-block-12 text-block-13 text-block-14">
          <strong>
            NEXT SESSION: {cfg.next_session_date}, {cfg.next_session_time_edt} /{" "}
            {cfg.next_session_time_cdt} / {cfg.next_session_time_mdt} or{" "}
            {cfg.next_session_time_pdt}
          </strong>
        </div>
      </section>
      <div style={{ paddingTop: "56.17021276595745%" }} className="w-video w-embed">
        <iframe
          className="embedly-embed"
          src="https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FXnUM4jaTMTI%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DXnUM4jaTMTI&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FXnUM4jaTMTI%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
          scrolling="no"
          allowFullScreen
          title="30forUs Sizzle"
        ></iframe>
      </div>
      <div className="section video holiday-spectacular-video">
        <div className="btn_trailer">
          <h2 className="heading-3">
            <span className="text-outline outline-white">HOLIDAY</span> SPECTACULAR
          </h2>
        </div>
        <div className="overlay-video"></div>
        <img
          src="/images/holiday-spectacular-thumbnail.webp"
          loading="lazy"
          sizes="100vw"
          srcSet="/images/holiday-spectacular-thumbnail-p-500.webp 500w, /images/holiday-spectacular-thumbnail-p-800.webp 800w, /images/holiday-spectacular-thumbnail-p-1080.webp 1080w, /images/holiday-spectacular-thumbnail.webp 1280w"
          alt="Holiday Spectacular video"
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
            dangerouslySetInnerHTML={{ __html: lightboxJson }}
          />
        </a>
      </div>
      <section className="section youth-police">
        <h2 className="youth-heading">
          Youth Police<br />
          Sports Tournaments
        </h2>
        <div className="youth-wrapper">
          <div className="youth-img">
            <img
              src="/images/youth-img-copy.webp"
              loading="lazy"
              sizes="100vw"
              srcSet="/images/youth-img-copy-p-500.webp 500w, /images/youth-img-copy-p-800.webp 800w, /images/youth-img-copy.webp 1000w"
              alt="Youth Police Sports Tournament"
            />
          </div>
          <div className="text-youth-wrapper">
            <div>
              <div className="text-block-15">Registration</div>
              <div className="text-block-16">starts at 11 am</div>
            </div>
            <div>
              <div className="text-block-15 less-padding-top">kick-off</div>
              <div className="text-block-16">starts at 1 pm</div>
            </div>
            <div>
              <div className="text-block-15 less-padding-top">ages</div>
              <div className="text-block-16">8 - 14 yrs</div>
            </div>
          </div>
          <div className="coaches-wrapper">
            <div className="coach-img">
              <img
                src="/images/COACHES-1.webp"
                loading="lazy"
                sizes="100vw"
                srcSet="/images/COACHES-1-p-500.webp 500w, /images/COACHES-1.webp 642w"
                alt="Jefferson County Sheriffs Office coaches"
              />
              <div className="text-block-17">Jefferson COunty Sheriffs Office</div>
            </div>
            <div className="vs-text">VS</div>
            <div className="coach-img">
              <img
                src="/images/COACHES-2.webp"
                loading="lazy"
                sizes="100vw"
                srcSet="/images/COACHES-2-p-500.webp 500w, /images/COACHES-2.webp 644w"
                alt="Birmingham Police Department coaches"
              />
              <div className="text-block-17">Birmingham p0lice department</div>
            </div>
          </div>
        </div>
        <div className="text-block-copy">UAB LEGACY PAVILION | 1219 6th ave s, birmingham, al 35294</div>
      </section>
    </>
  );
}
