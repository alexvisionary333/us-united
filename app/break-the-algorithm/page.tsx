import type { Metadata } from "next";
import { getSiteConfig } from "../../lib/data";

export const metadata: Metadata = {
  title: "Break the Algorithm",
  description:
    "The Social Media Reset, Dec 12 – Jan 18. Small tasks, one week at a time. Take the pledge and take back your feed.",
};

// Week cards for "How it works". Edit the text here to change the page.
const WEEKS = [
  {
    n: "01",
    label: "Week 1",
    title: "Reset",
    tagline: "Let's do some cleaning",
    tasks: [
      "Set app time limits",
      "Unfollow or mute 5 accounts that make you feel bad",
      "Take scroll breaks",
    ],
  },
  {
    n: "02",
    label: "Week 2",
    title: "Replace",
    tagline: "Bring in that good energy",
    tasks: [
      "Follow 5 accounts that make you feel good",
      "Share good news",
      "Pair scrolling with a healthy habit",
    ],
  },
  {
    n: "03",
    label: "Week 3",
    title: "Connect",
    tagline: "Give that good energy back",
    tasks: [
      "Get outside",
      "Watch a game with a rival fan",
      "Call someone you've drifted from",
    ],
  },
  {
    n: "04",
    label: "Week 4",
    title: "Take Action",
    tagline: "Make it a moment",
    tasks: [
      "12 hours, no social media",
      "Volunteer and meet your neighbors",
      "Share a pic when you're back",
    ],
    highlight: true,
  },
];

const STEPS = [
  { title: "Take the pledge", body: "Commit to breaking the algorithm." },
  { title: "Pass the purple", body: "Share it with friends." },
  { title: "Win Unity Seats", body: "Each pass is an entry for game tickets." },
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
.bta-btn-violet { background-color: var(--blue-violet) !important; color: #fff !important; }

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
.bta-stat { background: #000; color: #fff; padding-top: 48px; padding-bottom: 48px; }
.bta-stat .bta-wrap { display: flex; align-items: center; gap: 40px; }
.bta-stat__num { font-size: clamp(64px, 8vw, 110px); font-weight: 700; line-height: 1; color: #b9a2f7; }
.bta-stat p { font-size: clamp(18px, 2vw, 26px); line-height: 1.3; margin: 0; font-weight: 700; }
.bta-stat small { display: block; margin-top: 8px; font-size: 13px; font-weight: 400; opacity: .75; }

/* 3. How it works */
#how-it-works { scroll-margin-top: 80px; }
.bta-weeks { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 40px; }
.bta-week {
  position: relative; overflow: hidden; background: #fff; border-radius: 16px;
  padding: 24px 22px 80px; min-height: 340px;
}
.bta-week__label { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--blue-violet); }
.bta-week h3 { font-size: 28px; margin: 10px 0 6px; text-transform: uppercase; }
.bta-week__tag { font-style: italic; color: var(--blue-violet); margin: 0 0 14px; font-size: 15px; }
.bta-week ul { list-style: none; padding: 0; margin: 0; }
.bta-week li { position: relative; padding-left: 24px; margin-bottom: 10px; font-size: 15px; line-height: 1.35; }
.bta-week li::before {
  content: ""; position: absolute; left: 0; top: 2px; width: 13px; height: 13px;
  border: 1.5px solid currentColor; border-radius: 50%;
}
.bta-week__num {
  position: absolute; right: 12px; bottom: -14px; font-size: 96px; font-weight: 700;
  line-height: 1; color: rgba(102, 35, 238, .1);
}
.bta-week--hi { background: var(--blue-violet); color: #fff; }
.bta-week--hi .bta-week__label, .bta-week--hi .bta-week__tag { color: #fff; }
.bta-week--hi .bta-week__num { color: rgba(255,255,255,.15); }
.bta-date {
  display: inline-block; background: #000; color: #fff; font-size: 12px; font-weight: 700;
  letter-spacing: .06em; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; margin-bottom: 14px;
}

/* 4. Take the pledge */
.bta-pledge { padding-top: 0; }
.bta-pledge .bta-wrap {
  background: #fff; border-radius: 16px; padding: 36px;
  display: grid; grid-template-columns: 1.1fr 2fr auto; gap: 32px; align-items: center;
}
.bta-pledge .bta-h2 { font-size: clamp(26px, 2.6vw, 36px); margin: 0; }
.bta-pledge__terms { font-size: 12px; color: #555; margin-top: 12px; }
.bta-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.bta-step { background: #f5f5f5; border-radius: 12px; padding: 16px; }
.bta-step__n { font-size: 28px; font-weight: 700; color: var(--blue-violet); line-height: 1; }
.bta-step h4 { font-size: 16px; margin: 10px 0 4px; color: #000; }
.bta-step p { font-size: 14px; line-height: 1.35; margin: 0; color: #333; }

/* 5. Follow along */
.bta-follow { padding-top: 0; }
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
  .bta-weeks { grid-template-columns: repeat(2, 1fr); }
  .bta-pledge .bta-wrap { grid-template-columns: 1fr; }
}
@media (max-width: 767px) {
  .bta-sec { padding: 56px 20px; }
  .bta-hero2 { padding-top: 100px; padding-bottom: 40px; min-height: 0; }
  .bta-hero2 .bta-wrap, .bta-follow .bta-wrap { grid-template-columns: 1fr; gap: 28px; }
  .bta-hero2 h1 { margin-bottom: 16px; }
  .bta-hero2 .bta-lead { font-size: 16px; margin-bottom: 24px; }
  .bta-hero2 img { margin: 0 auto; max-height: 60vh; object-fit: cover; }
  .bta-stat .bta-wrap { flex-direction: column; align-items: flex-start; gap: 12px; }
  .bta-weeks { grid-template-columns: 1fr; }
  .bta-week { min-height: 0; }
  .bta-pledge, .bta-follow { padding-top: 0; }
  .bta-pledge .bta-wrap, .bta-follow .bta-wrap { padding: 24px; }
  .bta-steps { grid-template-columns: 1fr; }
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

      {/* 3. How it works */}
      <section id="how-it-works" className="bta-sec">
        <div className="bta-wrap">
          <div className="bta-eyebrow">How it works</div>
          <h2 className="bta-h2">Small tasks, one week at a time.</h2>
          <p className="bta-lead">
            Each week in January, try a few small tasks. Do what you can, then
            share it with us.
          </p>
          <div className="bta-weeks">
            {WEEKS.map((w) => (
              <div
                key={w.n}
                className={`bta-week${w.highlight ? " bta-week--hi" : ""}`}
              >
                <div className="bta-week__label">{w.label}</div>
                <h3>{w.title}</h3>
                <p className="bta-week__tag">{w.tagline}</p>
                {w.highlight ? (
                  <div className="bta-date">{bta.finale_date}</div>
                ) : null}
                <ul>
                  {w.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="bta-week__num" aria-hidden="true">
                  {w.n}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Take the pledge */}
      <section className="bta-sec bta-pledge">
        <div className="bta-wrap">
          <div>
            <div className="bta-eyebrow">Take the pledge</div>
            <h2 className="bta-h2">Pledge, pass the purple, win Unity Seats.</h2>
            <p className="bta-pledge__terms">
              Prize terms: no travel or hotel covered; tickets usable within 12
              months.
            </p>
          </div>
          <div className="bta-steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="bta-step">
                <div className="bta-step__n">{i + 1}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <PledgeButton href={bta.pledge_url} className="bta-btn-violet" />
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
