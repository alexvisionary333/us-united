import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Birmingham — Flag Football",
  robots: { index: false, follow: false },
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

export default function BirminghamFlagFootballPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: headStyle }} />

      <section id="our-mission" data-w-id="0233df04-8d4e-f935-761e-694321788fbb" className="section landing">
        <div className="container w-container">
          <h1 data-w-id="0233df04-8d4e-f935-761e-694321788fbe" className="heading-10 title">
            The 205 Community Kick-Off<span className="outline"></span>
          </h1>
        </div>
        <div className="fixed-buttons">
          <a href="#footer" className="btn_fixed join w-button">join us</a>
        </div>
      </section>

      <section id="our-mission" data-w-id="b16ecb48-5a6f-f06f-32ac-ee738737198d" className="section mission white">
        <div className="container w-container">
          <div className="div-block-9">
            <a
              href="https://xz8rzwepm2a.typeform.com/to/FiNp9sRT"
              target="_blank"
              className="button-4 w-button"
            >
              REGISTER TODAY
            </a>
          </div>
          <img
            src="/images/Artboard-1-copy.jpg"
            loading="lazy"
            sizes="100vw"
            srcSet="/images/Artboard-1-copy-p-500.jpg 500w, /images/Artboard-1-copy-p-800.jpg 800w, /images/Artboard-1-copy.jpg 1080w"
            alt="Birmingham youth flag football event"
            className="image-13"
          />
          <div className="div-block-10">
            <a
              href="https://xz8rzwepm2a.typeform.com/to/FiNp9sRT"
              target="_blank"
              className="button-4 w-button"
            >
              REGISTER TODAY
            </a>
          </div>
        </div>
      </section>

      <section id="our-mission" data-w-id="309f32a7-f750-45ac-d123-45c14b1bc0ff" className="section mission white nopadd"></section>
    </>
  );
}
