import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "Break the Algorithm",
  description:
    "The Social Media Reset, Dec 12 – Jan 18. Small tasks, one week at a time. Take the pledge and take back your feed.",
};

// "How it works" content. Edit the text here to change the page.
const ACTIONS = [
  "Follow positive accounts",
  "Mute the rage",
  "Share one good thing a week",
  "Connect with your community",
];

const STEPS = [
  { title: "Take the Unity Pledge", body: "Commit to breaking the algorithm." },
  { title: "Pass the purple", body: "Share it with friends." },
  { title: "Win Unity Seats", body: "Every pass is an entry for 2 tickets." },
];

const CSS = `
.bta-page { color: #000; background: #f5f5f5; }
.bta-page *, .bta-page *::before, .bta-page *::after { box-sizing: border-box; }
.bta-wrap { width: 100%; max-width: 1200px; margin: 0 auto; }
.bta-sec { padding: 80px max(6%, 70px); }
.bta-eyebrow {
  font-size: 14px; font-weight: 700; letter-spacing: .08em;
  text-transform: uppercase; margin-bottom: 16px; color: var(--blue-violet);
}
.bta-h2 {
  font-size: clamp(32px, 4vw, 56px); line-height: 1.05;
  text-transform: uppercase; margin: 0 0 16px;
}
.bta-lead { font-size: 18px; line-height: 1.5; max-width: 620px; margin: 0; }
.bta-page .button { display: inline-flex; justify-content: center; max-width: none; }

/* 1. Hero */
.bta-hero2 {
  background: var(--blue-violet); color: #fff;
  padding-top: 130px; min-height: 100vh; min-height: 100svh;
  display: flex; align-items: center;
}
.bta-hero2 .bta-wrap { display: grid; grid-template-columns: 1.15fr 1fr; gap: 5vw; align-items: center; }
.bta-hero2 .bta-eyebrow { color: #fff; }
.bta-hero2 h1 {
  font-size: clamp(42px, 5.6vw, 88px); line-height: 1; margin: 0 0 24px;
  text-transform: uppercase;
}
.bta-hero2 .bta-lead { margin-bottom: 32px; }
.bta-hero2__ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; }
.bta-hero2__ctas .bta-link {
  color: #fff; font-weight: 700; text-transform: uppercase; text-decoration: underline;
  text-underline-offset: 4px;
}
.bta-hero2 img { display: block; width: 100%; max-width: 560px; max-height: 672px; height: auto; margin-left: auto; object-fit: contain; }

/* 2. Stat band */
.bta-stat { background: #f7f0da; color: #000; padding-top: 48px; padding-bottom: 48px; }
.bta-stat .bta-wrap { display: flex; align-items: center; gap: 40px; }
.bta-stat__num { font-size: clamp(64px, 8vw, 110px); font-weight: 700; line-height: 1; color: var(--blue-violet); }
.bta-stat p { font-size: clamp(18px, 2vw, 26px); line-height: 1.3; margin: 0; font-weight: 700; }
.bta-stat small { display: block; margin-top: 8px; font-size: 13px; font-weight: 400; color: #444; }

/* 3. How it works + pledge (design option 3) */
.bta-hiw { background: #000; color: #fff; padding-top: 96px; padding-bottom: 96px; scroll-margin-top: 80px; }
.bta-hiw__top { display: flex; flex-direction: column; align-items: center; gap: 32px; text-align: center; }
.bta-hiw .bta-eyebrow { color: #b9a2f7; margin: 0; }
.bta-hiw h2 {
  margin: 0; font-size: clamp(44px, 6vw, 84px); line-height: 1; text-transform: uppercase;
}
.bta-hiw .bta-outline { color: transparent; -webkit-text-stroke: 2px #fff; }
.bta-hiw__lead { margin: 0; font-size: clamp(18px, 1.7vw, 22px); line-height: 1.45; max-width: 640px; }
.bta-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; max-width: 980px; }
.bta-chips li {
  border: 2px solid #fff; border-radius: 999px; padding: 14px 24px; font-size: 18px; font-weight: 700;
}
.bta-chips li:last-child { background: var(--blue-violet); border-color: var(--blue-violet); }
.bta-win {
  margin-top: 80px; background: var(--blue-violet); border-radius: 20px; padding: 48px 40px;
  display: flex; flex-direction: column; gap: 32px;
}
.bta-win h3 { margin: 0; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.02; text-transform: uppercase; color: #fff; }
.bta-win ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 16px; }
.bta-win li {
  flex: 1 1 240px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.25);
  border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 8px; color: #fff;
}
.bta-win li:last-child { background: #fff; color: #000; border-color: #fff; }
.bta-win__n { font-size: 44px; font-weight: 700; line-height: 1; }
.bta-win li:last-child .bta-win__n { color: var(--blue-violet); }
.bta-win strong { font-size: 20px; font-weight: 700; text-transform: uppercase; }
.bta-win li span:last-child { font-size: 16px; line-height: 1.4; }
.bta-hiw__cta { display: flex; justify-content: center; padding-top: 40px; }
.bta-hiw__cta .button { height: 60px; padding: 0 44px; font-size: 16px; }

/* 5. Follow along */
.bta-follow .bta-wrap {
  background: #ece6fd; border-radius: 16px; padding: 36px;
  display: grid; grid-template-columns: 1fr 1.2fr; gap: 40px; align-items: center;
}
.bta-follow img { display: block; width: 100%; height: auto; border-radius: 12px; }
.bta-follow .bta-h2 { font-size: clamp(26px, 2.6vw, 36px); }
.bta-socials { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
.bta-socials .button { background: #000; color: #fff; }

/* 6. Closing CTA */
.bta-close { background: var(--blue-violet); color: #fff; }
.bta-close .bta-wrap { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; }
.bta-close .bta-h2 { margin: 0 0 8px; }
.bta-close p { margin: 0; font-size: 17px; }

@media (max-width: 991px) {
}
@media (max-width: 767px) {
  .bta-sec { padding: 56px 20px; }
  .bta-hero2 { padding-top: 100px; padding-bottom: 40px; min-height: 0; }
  .bta-hero2 .bta-wrap, .bta-follow .bta-wrap { grid-template-columns: 1fr; gap: 28px; }
  .bta-hero2 h1 { margin-bottom: 16px; }
  .bta-hero2 .bta-lead { font-size: 16px; margin-bottom: 24px; }
  .bta-hero2 img { margin: 0 auto; max-height: 60vh; object-fit: cover; }
  .bta-stat .bta-wrap { flex-direction: column; align-items: flex-start; gap: 12px; }
  .bta-hiw { padding-top: 64px; padding-bottom: 64px; }
  .bta-hiw .bta-outline { -webkit-text-stroke-width: 1px; }
  .bta-chips li { font-size: 16px; padding: 12px 20px; }
  .bta-win { margin-top: 48px; padding: 28px 20px; }
  .bta-follow .bta-wrap { padding: 24px; }
}
`;

function PledgeButton({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`button w-button ${className}`}
    >
      Take the pledge
    </a>
  );
}

export default function BreakTheAlgorithmPage() {
  const bta = getSiteConfig().break_the_algorithm;
  return (
    <div className="bta-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* 1. Hero */}
      <section className="bta-sec bta-hero2">
        <div className="bta-wrap">
          <div>
            <div className="bta-eyebrow">{bta.eyebrow}</div>
            <h1>It&apos;s time to break the algorithm.</h1>
            <p className="bta-lead">
              Social media is controlling how we feel about one another. But
              it doesn&apos;t have to be this way. Take control back and make
              your feed something you actually care about.
            </p>
            <div className="bta-hero2__ctas">
              <PledgeButton href={bta.pledge_url} />
              <a href="#how-it-works" className="bta-link">
                See how it works ↓
              </a>
            </div>
          </div>
          <img
            src="/images/uploads/break-the-algorithm/hero-campaign.jpg"
            alt="It's time to Break the Algorithm: hands holding a phone that reads 'The algorithm controls you'"
            loading="eager"
          />
        </div>
      </section>

      {/* 2. Stat band */}
      <section className="bta-sec bta-stat">
        <div className="bta-wrap">
          <div className="bta-stat__num">79%</div>
          <p>
            of Americans think social media has made us more divided
            politically.
            <small>Source: Pew Research Center</small>
          </p>
        </div>
      </section>

      {/* 3. How it works + pledge */}
      <section id="how-it-works" className="bta-sec bta-hiw">
        <div className="bta-wrap">
          <div className="bta-hiw__top">
            <div className="bta-eyebrow">How it works</div>
            <h2>
              Small actions. <span className="bta-outline">Big reset.</span>
            </h2>
            <p className="bta-hiw__lead">
              A couple of minutes a week is all it takes.
            </p>
            <ul className="bta-chips">
              {ACTIONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="bta-win">
            <h3>Pledge. Pass the purple. Win.</h3>
            <ol>
              {STEPS.map((st, i) => (
                <li key={st.title}>
                  <span className="bta-win__n">{i + 1}</span>
                  <strong>{st.title}</strong>
                  <span>{st.body}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="bta-hiw__cta">
            <PledgeButton href={bta.pledge_url} />
          </div>
        </div>
      </section>

      {/* 5. Follow along */}
      <section className="bta-sec bta-follow">
        <div className="bta-wrap">
          <img
            src="/images/uploads/break-the-algorithm/punch-card-placeholder.png"
            alt="Purple punch card titled Take Control of Your Life, with five circles for stickers"
            loading="lazy"
          />
          <div>
            <div className="bta-eyebrow">Follow along</div>
            <h2 className="bta-h2">Track your progress.</h2>
            <p className="bta-lead">
              Get each week&apos;s tasks on our socials. Add a sticker to your
              punch card for every task you finish, then share it with us.
            </p>
            <div className="bta-socials">
              <a
                href={bta.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="button w-button"
              >
                Instagram @us_united_org
              </a>
              <a
                href={bta.tiktok_url}
                target="_blank"
                rel="noopener noreferrer"
                className="button w-button"
              >
                TikTok @us.united
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing call to action */}
      <section className="bta-sec bta-close">
        <div className="bta-wrap">
          <div>
            <h2 className="bta-h2">Ready to take back your feed?</h2>
            <p>Take the pledge and get each week&apos;s task starting Dec 12.</p>
          </div>
          <PledgeButton href={bta.pledge_url} />
        </div>
      </section>
    </div>
  );
}
