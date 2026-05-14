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

export default function ThirtyForUsPage() {
  const cfg = getSiteConfig()["30_for_us"];
  const nextSession = `NEXT SESSION: ${cfg.next_session_date}, ${cfg.next_session_time_edt} / ${cfg.next_session_time_cdt} / ${cfg.next_session_time_mdt} or ${cfg.next_session_time_pdt}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: headStyle }} />

      <section id="30-for-us" className="section mission">
        <div className="container w-container">
          <img src="/images/usunited_logo_updated.svg" loading="lazy" width="448" alt="US United" className="image-12" />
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
          alt="Americans gathered in conversation for 30 For US"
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

    </>
  );
}
