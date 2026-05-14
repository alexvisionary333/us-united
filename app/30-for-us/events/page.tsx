import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "30 for US — Events",
};

const eventRegistrationScript = `
$('#form-30-for-us-event-registration').submit((e)=>{
  e.preventDefault();
  function convertFormToJSON(form) {
    var array = $(form).serializeArray();
    var json = {};
    $.each(array, function () {
      json[this.name] = this.value || "";
    });
    return json;
  }
  const form = $(e.target)
  const data = convertFormToJSON(form)
  $.ajax({
    url: 'https://us-central1-us-united.cloudfunctions.net/newsletter',
    method: "POST",
    data: JSON.stringify({
      email: data['EMAIL'],
      name: data['NAME'],
      zip: data['ZIP_CODE']
    }),
    headers: {
      accept: 'text/html',
      'content-type': 'application/json'
    },
    success: function () {
      window.location = "https://30forus.originalsyndicate.com/"
    },
    error: function (err) {
      console.error(err)
    },
  });
});
`;

export default function ThirtyForUsEventsPage() {
  return (
    <>
      <section id="our-mission" data-w-id="0233df04-8d4e-f935-761e-694321788fbb" className="section mission">
        <div className="container w-container">
          <img src="/images/usunited_logo_updated.svg" loading="lazy" width="448" alt="US United" className="image-12" />
          <h1 data-w-id="0233df04-8d4e-f935-761e-694321788fbe" className="heading-10 _30-for-us">
            JOIN TODAY&#x27;S 30 FOR US<span className="outline"></span>
          </h1>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
      </section>

      <section id="our-mission" data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198d" className="section mission white">
        <div className="container w-container">
          <h1 data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198f" className="heading-10 black _30-for-us">
            Please accept our Code of Conduct and Release To Join.{" "}
          </h1>
          <div data-w-id="b16ecb48-5a6f-f06f-32ac-ee7387371991" className="text-block-8">
            Once you click accept after each of those, please enter your name, email address, mobile number and zip code to register and enter our Zoom group conversation.  Thank you for joining US!
          </div>
        </div>
        <h3 className="heading-10 black">Code of Conduct</h3>
        <div className="text-block-10">
          By accepting our invitation and joining a session, you agree to follow our Code of Conduct and accept our Release.<br />
        </div>
        <ul role="list" className="list">
          <li className="list-item"><strong>Be kind and courteous:</strong>  We’re all in this together to create a welcoming and supportive environment.  30 FOR US is not a debate, but rather a conversation to listen, to learn and to build understanding.  There is no “winner” of the conversation.</li>
          <li className="list-item"><strong>No hate speech nor bullying:</strong>  Make sure that everyone feels safe.  You agree to speak politely and respectfully to other participants at all times. Bullying of any kind is not allowed and degrading comments about things such as race, religion, culture, sexual orientation, gender, identity or political beliefs will not be tolerated. </li>
          <li className="list-item"><strong>Respect everyone’s privacy:</strong>  Being part of this group requires mutual trust.  Authentic, expressive discussions make these conversations great but may also be sensitive and private.  Specific and personal information shared in your conversations should stay confidential.</li>
          <li className="list-item"><strong>Right to remove:</strong> US United and its moderators reserve the right to remove you or any participant that violates this Code of Conduct from a 30 FOR US call and from future events.</li>
        </ul>
        <h3 className="heading-10 black">Release</h3>
        <div className="text-block-10">
          I grant permission to US United Inc. and its affiliates, consultants or advisors to use my name, image, likeness, in video or still format and /or my voice as recorded in audio or video without payment or other consideration.  In addition, I grant permission to US United Inc. and its affiliates, consultants or advisors to use any written material, questionnaire responses or other work product created during 30 For US without payment or other consideration.   I understand that my image, audio, video or content may be edited, copied, exhibited, published or distributed and I waive the right to inspect or approve the finished product wherein my likeness or other information appears.  I hereby waive all and any rights to all royalties or any other compensation in any form when it comes to the use of the video or videos indicated in this form.  I consent that the materials will be the sole property of US United Inc. and shall not be returned to me.  I release US United Inc. from any liability, petitions, and causes of actions caused by me or by my heirs, executives or any other party and will hold US United Inc., its officers and directors harmless. <br />
        </div>
      </section>

      <section id="our-mission" data-w-id="309f32a7-f750-45ac-d123-45c14b1bc0ff" className="section mission white nopadd"></section>

      <section id="join-the-conversation" data-w-id="50760ecd-2cde-77b3-cb68-a7650667598c" className="section mission orange">
        <div className="container w-container">
          <h1 className="heading-11 _30-for-us">Join 30 For US</h1>
        </div>
        <p className="paragraph">By registering below you agree to the Code of Conduct and Release above. Once you are registered, you will forwarded to our 30 for Us virtual meeting room.</p>
        <a id="ADD-TO-CALENDAR" href="/30-for-us/add-to-calendar" className="button-6 orange w-button">
          ADD TO CALENDAR
        </a>
        <div className="form-block-2 w-form">
          <form
            id="form-30-for-us-event-registration"
            name="email-form"
            data-name="Email Form"
            method="POST"
            action="/api/email-signup"
            className="form"
            data-wf-page-id="6333bd21fa58c842acf7afd5"
            data-wf-element-id="54052411-d6c3-a69d-34ca-5461ffb889ce"
          >
            <label htmlFor="NAME-3">Name</label>
            <input className="text-field w-input" maxLength={256} name="NAME" data-name="NAME" placeholder="" type="text" id="NAME-3" required />
            <label htmlFor="ZIP_CODE-2">Zip Code</label>
            <input className="text-field-2 w-input" maxLength={256} name="ZIP_CODE" data-name="ZIP_CODE" placeholder="" type="text" id="ZIP_CODE-2" required />
            <label htmlFor="EMAIL-3">Email Address</label>
            <input className="text-field-3 w-input" maxLength={256} name="EMAIL" data-name="EMAIL" placeholder="" type="email" id="EMAIL-3" required />
            <label className="w-checkbox">
              <input type="checkbox" name="Terms" id="Terms" data-name="Terms" required className="w-checkbox-input checkbox" />
              <span className="checkbox-label-2 w-form-label">I agree to the Code of Conduct, and accept the terms of the Release above.</span>
            </label>
            <input className="hidden-feild w-input" maxLength={256} name="30-for-us" data-hidden="30-for-us" data-name="30-for-us" placeholder="Example Text" type="text" id="30-for-us" />
            <input type="submit" data-wait="Please wait..." className="submit orange w-button" value="Submit" />
          </form>
          <div className="success-message-2 w-form-done">
            <div className="text-block-9">Thank you! Your submission has been received and you will be redirected to our call in a few minutes!</div>
          </div>
          <div className="w-form-fail">
            <div>Oops! Something went wrong while submitting the form.</div>
          </div>
        </div>
      </section>

      <Script
        id="event-registration-handler"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: eventRegistrationScript }}
      />
    </>
  );
}
