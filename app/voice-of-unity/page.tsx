import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice of Unity",
};

export default function VoiceOfUnityPage() {
  return (
    <>
      <section id="start" className="section presents">
        <img src="/images/logo_us-united_white_cropped.svg" loading="eager" alt="US United" className="logo_small" />
        <div className="text-block-6">PRESENTS</div>
      </section>
      <div id="black-and-blue" className="section bg_image back-and-blue_podcast"></div>
      <div id="free-hugs" className="section free-hugs">
        <a href="https://freehugsproject.com/" target="_blank" className="w-inline-block">
          <img src="/images/logo_free-hugs.png" loading="lazy" alt="Free Hugs Project" className="logo_free-hugs" />
        </a>
        <div
          data-poster-url="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -poster-00001.jpg"
          data-video-urls="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -transcode.mp4,https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -transcode.webm"
          data-autoplay="true"
          data-loop="true"
          data-wf-ignore="true"
          className="background-video w-background-video w-background-video-atom"
        >
          <video
            id="e6a378bb-d2ff-d7a5-aa5c-18053fefa92f-video"
            autoPlay
            loop
            style={{
              backgroundImage:
                'url("https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -poster-00001.jpg")',
            }}
            muted
            playsInline
            data-wf-ignore="true"
            data-object-fit="cover"
          >
            <source
              src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -transcode.mp4"
              data-wf-ignore="true"
            />
            <source
              src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/6110d8b2216e95a193d251d6_bg_Free-Hugs-Project -transcode.webm"
              data-wf-ignore="true"
            />
          </video>
        </div>
      </div>
    </>
  );
}
