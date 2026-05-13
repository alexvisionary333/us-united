import Script from "next/script";
import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

const pageDescription = "We ask Americans to take just 30 minutes, once per month, to join a small group conversation around a thought-provoking topic provided by US United. Join the dialogue and break out of your daily routine and box to re-engage and reconnect with those with different backgrounds from our own.";

export const metadata: Metadata = {
  title: "30 for US",
  description: pageDescription,
  alternates: { canonical: "https://www.us-united.org/30-for-us" },
  openGraph: { title: "30 for US", description: pageDescription, type: "website" },
  twitter: { card: "summary_large_image", title: "30 for US", description: pageDescription },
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

const videoPlayerStyle = `
  .video-player {
    position: relative;
  }
  .video-player video {
    width: 100%;
    height: auto;
    aspect-ratio: 16/9;
  }
  .video-controls {
    height: 100px;
    width: 100px;
    position: absolute;
    top: 50%;
    left:50%;
    transform: translate(-50%, -50%);
    z-index: 1000;
    cursor: pointer;
  }
  .video-controls.hide {
    visibility:hidden;
  }
  .video-controls-pause {
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 60px;
    cursor: pointer;
    z-index: 1000;
  }
  .video-controls-pause.hide {
    visibility:hidden;
  }
  .video-controls-pause svg {
    margin-left: 20px;
  }
`;

const videoPlayerScript = `
  var videoPlayer = document.querySelector('.us-thirty-video');
  var videoControls = document.querySelector('.video-controls');
  var pauseControl = document.querySelector('.video-controls-pause');
  if (videoPlayer && videoControls && pauseControl) {
    videoControls.addEventListener('click', function(){
      videoPlayer.play();
      this.classList.add('hide');
      pauseControl.classList.remove('hide');
    });
    pauseControl.addEventListener('click', function(){
      videoPlayer.pause();
      videoControls.classList.remove('hide');
      this.classList.add('hide');
    });
  }
`;

export default function ThirtyForUsPage() {
  const cfg = getSiteConfig()["30_for_us"];
  const nextSession = `NEXT SESSION: ${cfg.next_session_date}, ${cfg.next_session_time_edt} / ${cfg.next_session_time_cdt} / ${cfg.next_session_time_mdt} or ${cfg.next_session_time_pdt}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: headStyle }} />

      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <img src="/images/usunited_logo_updated.svg" loading="lazy" width="448" alt="" className="image-12" />
          <h1 className="heading-10 _30-for-us">
            Take just 30 minutes.<br />
            Once a month.<br />
            <span className="outline">Join the conversation.</span>
          </h1>
          <div className="herobuttoncontainer">
            <a href="/30-for-us/events" className="download-btn w-button">Join The Call</a>
          </div>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
        <div className="text-block-11 text-block-12 text-block-13 text-block-14">
          <strong>{nextSession}</strong>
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

      <section id="our-mission" data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198d" className="section mission white">
        <div className="container w-container">
          <h1 data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198f" className="heading-10 black _30-for-us">
            How can you make <br />unity happen?{" "}
          </h1>
          <div data-w-id="b16ecb48-5a6f-f06f-32ac-ee7387371991" className="text-block-8">
            Thousands of people will come together.<br />   <br />
            You will be placed in an online video group of 5 people  from around the country.  <br /><br />
            Discuss Timely and though provoking topics  provided by US United.<br /><br />
            Our simple idea: If we each break out of our bubble to connect with people with different backgrounds and experiences, we will embrace unity through listening and civil discourse. Only then can we stop the division that dominates our culture.
          </div>
        </div>
      </section>

      <section id="our-mission" data-w-id="309f32a7-f750-45ac-d123-45c14b1bc0ff" className="section mission white nopadd">
        <img
          src="/images/us_30_image.jpg"
          loading="lazy"
          sizes="100vw"
          srcSet="/images/us_30_image-p-500.jpeg 500w, /images/us_30_image-p-800.jpeg 800w, /images/us_30_image-p-1080.jpeg 1080w, /images/us_30_image-p-1600.jpeg 1600w, /images/us_30_image-p-2000.jpeg 2000w, /images/us_30_image-p-2600.jpeg 2600w, /images/us_30_image.jpg 2880w"
          alt=""
        />
      </section>

      <section id="our-mission" data-w-id="9a91154c-4226-6b9d-5c5b-39e0f8d12541" className="section mission white">
        <div className="container w-container">
          <div className="text-block-8">
            <strong>Did you know that in 2018, Oprah got 14 voters in Grand Rapids, Michigan together - 7 who voted for Trump and 7 who did not - to discuss current political events?<br /></strong>
            <br />She saw division up close.<br /><br />
            Oprah and her team never intended to go back to Grand Rapids. But then she learned that, after disagreeing on virtually everything, the group stayed in close touch. Members from opposite sides of the divide actually became friends, organizing outings and talking every day in  a private facebook chat group. <br /><br />
            <strong>This inspired US United…..we can all do this.</strong>
          </div>
        </div>
      </section>

      <section id="join-the-conversation" data-w-id="50760ecd-2cde-77b3-cb68-a7650667598c" className="section mission orange">
        <div className="container w-container">
          <h1 className="heading-11 _30-for-us">Join the conversation</h1>
        </div>
        <p className="paragraph">Sign up with your email or mobile number.  We will send you a link to join our next 30 For US video call.  And soon, we will also offer 30 For US in person.</p>
        <div className="form-block-2 w-form">
          <form
            id="form-30-for-us"
            name="email-form"
            data-name="Email Form"
            method="POST"
            action="/api/email-signup"
            data-wf-page-id="62c83d8d82bdab1f8ddf0752"
            data-wf-element-id="54052411-d6c3-a69d-34ca-5461ffb889ce"
          >
            <label htmlFor="NAME-3">Name</label>
            <input className="text-field w-input" maxLength={256} name="NAME" data-name="NAME" placeholder="" type="text" id="NAME-3" required />
            <label htmlFor="ZIP_CODE-2">Zip Code</label>
            <input className="text-field-2 w-input" maxLength={256} name="ZIP_CODE" data-name="ZIP_CODE" placeholder="" type="text" id="ZIP_CODE-2" required />
            <label htmlFor="EMAIL-3">Email Address</label>
            <input className="text-field-3 w-input" maxLength={256} name="EMAIL" data-name="EMAIL" placeholder="" type="email" id="EMAIL-3" required />
            <input className="hidden-feild w-input" maxLength={256} name="30-for-us" data-hidden="30-for-us" data-name="30-for-us" placeholder="Example Text" type="text" id="30-for-us" />
            <input type="submit" data-wait="Please wait..." className="submit orange w-button" value="Submit" />
          </form>
          <div className="success-message-2 w-form-done">
            <div className="text-block-9">Thank you! Your submission has been received!</div>
          </div>
          <div className="w-form-fail">
            <div>Oops! Something went wrong while submitting the form.</div>
          </div>
        </div>
      </section>

      <section id="our-mission" data-w-id="e6a5a519-55f9-0e65-fa65-1a34bb7c5862" className="section mission black">
        <div className="container w-container">
          <h1 data-w-id="e6a5a519-55f9-0e65-fa65-1a34bb7c5865" className="heading-10 _30-for-us">Unity in action</h1>
          <div data-w-id="1438e7d1-eb5e-96e7-27fa-4639d9948394" className="text-block-8 black">
            If you miss a session or want to experience more, we will release the 30 For US video and podcast led by Sheriff Swanson and Ken Nwadike, Jr. along with their special guests.  Our Founders will demonstrate unity  in action!
          </div>
        </div>
      </section>

      <section id="our-mission" data-w-id="ae01ac01-0bfa-8d63-d364-3539d10a4b03" className="section mission">
        <div className="container w-container">
          <h3 className="heading-12">Watch</h3>
          <div className="html-embed w-embed w-script">
            <style dangerouslySetInnerHTML={{ __html: videoPlayerStyle }} />
            <div className="video-player">
              <div className="video-controls">
                <svg width="114" height="114" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="57" cy="57" r="57" fill="#F57C25"></circle>
                  <path d="M79 57.5 46.75 76.12V38.88L79 57.5Z" fill="#fff"></path>
                </svg>
              </div>
              <div className="video-controls-pause hide">
                <svg width="50" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="25" cy="25" r="25" fill="#F57C25"></circle>
                  <path fill="#fff" d="M18 17h6v16h-6zM27 17h6v16h-6z"></path>
                </svg>
              </div>
              <video
                className="us-thirty-video"
                poster="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/62cc35282ced23649650c7d2_us_united_poster.jpg"
              >
                <source
                  src="https://uploads-ssl.webflow.com/60ed5f372f8585616735d724/62cc0486c504961065ce8115_US_United_Video_30-transcode.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
            <Script
              id="video-player-controls"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{ __html: videoPlayerScript }}
            />
          </div>
          <h1
            data-w-id="c4d9d833-06bc-3d1b-d858-44b946c3c2b2"
            className="heading-13 video-heading"
          >
            30 for US in person
          </h1>
        </div>
        <div className="stay-connected">
          <img src="/images/stay-connected.svg" loading="lazy" alt="" className="image-11" />
          <a href="https://www.tiktok.com/@us_united?_t=8jh1npCRGpa&_r=1" target="_blank" className="btn_social w-inline-block">
            <img src="/images/tik-tok-logo.svg" loading="lazy" alt="" className="icn_social" />
          </a>
          <a href="https://www.facebook.com/USUnitedOrg" target="_blank" className="btn_social w-inline-block">
            <img src="/images/icn_facebook.svg" loading="lazy" alt="Facebook" className="icn_social" />
          </a>
          <a href="https://www.instagram.com/US_United_Org/" target="_blank" className="btn_social w-inline-block">
            <img src="/images/icn_instagram.svg" loading="lazy" alt="Instagram" className="icn_social" />
          </a>
          <a href="https://twitter.com/US_United_Org" target="_blank" className="btn_social w-inline-block">
            <img src="/images/x-logo.svg" loading="lazy" alt="" className="icn_social" />
          </a>
        </div>
      </section>
    </>
  );
}
