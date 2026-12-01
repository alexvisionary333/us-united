"use client";

// The original "UNITY Starts With US" hero, shown one section down while the
// Break the Algorithm hero is on top of the homepage (see
// break_the_algorithm.show_homepage_hero in data/site-config.json).
//
// The original version relies on Webflow page-load animations that shrink the
// documentary video ~4s after the page opens. With a new hero above it, that
// would happen off-screen, so this version plays the same "video gets smaller,
// headline slides in" move when the section scrolls into view instead.

import { useEffect, useRef, useState } from "react";

const VIDEO_BASE =
  "https://uploads-ssl.webflow.com/60ed5f372f8585616735d724%2F66951c8c7de2e7a5053aa335_It%20Starts%20With%20US%20FINE%20CUT%20V7%202025";

const CSS = `
.uh {
  position: relative;
  z-index: 1;
  background: #f7f0da;
  color: #000;
  min-height: 100vh;
  min-height: 100svh;
  padding: 110px max(5%, 70px) 80px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.uh__inner {
  position: relative;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 60vh;
  display: flex;
  align-items: center;
}
.uh__video {
  position: relative;
  width: 100%;
  height: 70vh;
  overflow: hidden;
  background: #000;
  transition: width 0.9s cubic-bezier(.22,.61,.36,1), height 0.9s cubic-bezier(.22,.61,.36,1);
}
.uh__video video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.uh__toggle {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: rgba(0,0,0,.55);
  color: #fff;
  font-size: 14px;
  line-height: 36px;
  cursor: pointer;
}
.uh__copy {
  position: absolute;
  right: 0;
  top: 50%;
  width: 42%;
  transform: translate(60px, -50%);
  opacity: 0;
  transition: opacity 0.8s ease 0.5s, transform 0.8s cubic-bezier(.22,.61,.36,1) 0.5s;
}
.uh h2 {
  margin: 0;
  font-size: 7vw;
  line-height: 1.05;
  font-weight: 700;
  text-align: left;
  color: #000;
}
.uh .uh__outline {
  color: transparent;
  -webkit-text-stroke: 2px #000;
}
.uh .button.button-cta {
  display: inline-flex;
  max-width: none;
  margin-top: 28px;
  background-color: var(--blue-violet);
  color: #fff;
}
/* Shrunk state, triggered when the section scrolls into view */
.uh.is-in .uh__video { width: 50%; height: 50vh; }
.uh.is-in .uh__copy { opacity: 1; transform: translate(0, -50%); }

@media (max-width: 991px) {
  .uh { padding: 100px 20px 56px; min-height: 0; }
  .uh__inner { flex-direction: column; align-items: stretch; min-height: 0; }
  .uh__video { height: 60vh; }
  .uh.is-in .uh__video { width: 100%; height: 45vh; }
  .uh__copy {
    position: static;
    width: 100%;
    margin-top: 28px;
    transform: translateY(40px);
  }
  .uh.is-in .uh__copy { transform: none; }
  .uh h2 { font-size: 15vw; }
}
@media (prefers-reduced-motion: reduce) {
  .uh__video, .uh__copy { transition: none; }
}
`;

export default function MovedUnityHero({ pledgeUrl }: { pledgeUrl: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`uh${inView ? " is-in" : ""}`}
      aria-label="Unity starts with US"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="uh__inner">
        <div className="uh__video">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster={`${VIDEO_BASE}-poster-00001.jpg`}
          >
            <source src={`${VIDEO_BASE}-transcode.mp4`} type="video/mp4" />
            <source src={`${VIDEO_BASE}-transcode.webm`} type="video/webm" />
          </video>
          <button
            type="button"
            className="uh__toggle"
            onClick={togglePlay}
            aria-label={paused ? "Play video" : "Pause video"}
          >
            {paused ? "▶" : "❚❚"}
          </button>
        </div>
        <div className="uh__copy">
          <h2>
            UNITY <span className="uh__outline">Starts</span> With US.
          </h2>
          <a
            href={pledgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-cta w-button"
          >
            Take the unity Pledge
          </a>
        </div>
      </div>
    </section>
  );
}
