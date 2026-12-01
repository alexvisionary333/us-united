import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "30 for US — Add to Calendar",
};

const fsCalendarInit = `
var calendarInvite = fsCalendar ({
   title: '.event-title',
   start: '.event-start',
   end: '.event-end',
   timezone: '.event-timezone',
   address: '.event-location',
   description: '.event-desc',
   eventItemClass: '.event-item-content',
   localize: true
});
`;

export default function AddToCalendarPage() {
  return (
    <>
      <section id="our-mission" data-w-id="0233df04-8d4e-f935-761e-694321788fbb" className="section mission">
        <div className="container w-container">
          <img src="/images/usunited_logo_updated.svg" loading="lazy" width="448" alt="US United" className="image-12" />
          <h1 data-w-id="0233df04-8d4e-f935-761e-694321788fbe" className="heading-10 _30-for-us">
            Save the Date<span className="outline"></span>
          </h1>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
      </section>

      <section
        id="our-mission"
        data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198d"
        className="section mission white event-item-content"
      >
        <div className="container w-container">
          <h1
            data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198f"
            className="heading-10 black _30-for-us event-title"
          >
            30 For US - January 7th, 2027<br />
            4 ET / 3 CT / 2 MT / 1 PT
          </h1>
          <div data-w-id="b16ecb48-5a6f-f06f-32ac-ee7387371991" className="text-block-8 event-desc">
            Join an online video call and, for 30 minutes, discuss important topics with people from different backgrounds all over the country.  We call it taking 30 For US.  This is how unity happens.<br /><br />
            To join the call, please visit the following link: <br />
            <a href="https://www.us-united.org/30-for-us/events">https://www.us-united.org/30-for-us/events</a>
          </div>
        </div>
        <div className="text-block-10 calendar-start-settings">
          <strong><em className="timezone">America/Los_Angeles</em></strong>January 7, 2027 1:00 PM<br />
        </div>
        <div className="text-block-10 calendar-end-settings">January 7, 2027 1:45 PM<br /></div>
        <div className="text-block-10 hidden-feild">
          Time Zone: <strong className="event-timezone">America/Los_Angeles</strong><br />
        </div>
        <div className="div-block-8">
          <a cal-platform="google" href="#" className="button-3 w-button">Add to Google Calendar</a>
          <a cal-platform="apple" href="#" className="button-3 w-button">Add to Apple Calendar</a>
          <a cal-platform="outlook" href="#" className="button-3 w-button">Add to Outlook Calendar</a>
        </div>
        <div className="text-block-10">
          Start Time: <strong className="event-start-time"> January 7th, 2027 1:00 PM </strong>
          <strong><em className="timezone">PST</em></strong><br />
          (2:00pm <strong>MST</strong> / 3:00pm <strong>CST</strong> / 4:00pm <strong>EST</strong>)<br />
        </div>
        <div className="text-block-10">
          End Time:<strong className="event-end-time">January 7th, 2027 1:45 PM</strong>(2:45pm <strong>MST</strong> / 3:45pm <strong>CST</strong> / 4:45pm <strong>EST</strong>)<br />
        </div>
      </section>

      <section id="our-mission" data-w-id="309f32a7-f750-45ac-d123-45c14b1bc0ff" className="section mission white nopadd"></section>

      <Script
        src="https://cdn.finsweet.com/files/fscalendar/calendar-invite-v1.0.min.js"
        strategy="afterInteractive"
      />
      <Script
        id="fs-calendar-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: fsCalendarInit }}
      />
    </>
  );
}
