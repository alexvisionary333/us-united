// Break the Algorithm campaign hero — sits at the very top of the homepage
// while the campaign runs. Turn it off (and put the original "UNITY Starts
// With US" hero back on top) by setting break_the_algorithm.show_homepage_hero
// to false in data/site-config.json.

import { getSiteConfig } from "../lib/data";

const CSS = `
.bta-hero {
  /* The documentary video below is position:fixed (Webflow scroll
     animation), so this hero must stack above it. */
  position: relative;
  z-index: 2;
  background-color: var(--blue-violet);
  color: #fff;
  padding: 115px 6% 60px;
  min-height: 100vh;
  min-height: 100svh;
  box-sizing: border-box;
  display: flex;
  align-items: center;
}
.bta-hero__inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 5vw;
  align-items: center;
}
.bta-hero__eyebrow {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 18px;
}
.bta-hero h1 {
  font-size: clamp(44px, 6.5vw, 104px);
  line-height: 1;
  margin: 0 0 24px;
  text-transform: uppercase;
}
.bta-hero__sub {
  font-size: clamp(17px, 1.6vw, 22px);
  line-height: 1.45;
  max-width: 560px;
  margin: 0 0 32px;
}
.bta-hero__sub small {
  display: block;
  font-size: 13px;
  opacity: .75;
  margin-top: 6px;
}
.bta-hero .button.button-cta {
  display: inline-flex;
  max-width: none;
}
.bta-hero__ctas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 32px;
}
.bta-hero__ctas .btn {
  text-transform: uppercase;
  letter-spacing: .04em;
}
.bta-hero__media img {
  display: block;
  width: 100%;
  max-width: 560px;
  max-height: 672px;
  height: auto;
  margin-left: auto;
  object-fit: contain;
}
@media (max-width: 767px) {
  .bta-hero {
    padding: 100px 20px 40px;
    min-height: 0;
    align-items: flex-start;
  }
  .bta-hero__inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .bta-hero__eyebrow { font-size: 12px; margin-bottom: 12px; }
  .bta-hero h1 { margin-bottom: 16px; }
  .bta-hero__sub { margin-bottom: 24px; }
  .bta-hero__media img { margin: 0 auto; max-height: 60vh; }
}
`;

export default function BreakTheAlgorithmHero() {
  const bta = getSiteConfig().break_the_algorithm;
  return (
    <section className="bta-hero" aria-label="Break the Algorithm">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bta-hero__inner">
        <div>
          <h1>Take back your feed.</h1>
          <p className="bta-hero__sub">
            79% of Americans think social media has made us more divided
            politically.
            <small>Source: Pew Research Center</small>
          </p>
          <div className="bta-hero__ctas">
            <a
              href={bta.pledge_url}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-cta w-button"
            >
              Take the pledge
            </a>
            <a href="/break-the-algorithm" className="btn">
              Learn more
            </a>
          </div>
        </div>
        <div className="bta-hero__media">
          <img
            src="/images/uploads/break-the-algorithm/hero-campaign.jpg"
            alt="It's time to Break the Algorithm: hands holding a phone that reads 'The algorithm controls you'"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
