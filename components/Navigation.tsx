"use client";

// Top-of-page navigation. The trigger and dropdown items all use the
// existing .nav-link className so they inherit Futura typography,
// white-on-purple coloring, hover scale, and transition timing from
// us-united.webflow.css. The dropdown panel inherits the navigation
// background color (var(--blue-violet)) and uses sharp corners — no
// drop shadows or rounded radii. Mobile drawer (controlled by the
// existing Lottie hamburger) shows WHO WE ARE as an inline accordion.

import { useEffect, useRef, useState } from "react";

const WHO_WE_ARE_ITEMS: { label: string; href: string }[] = [
  { label: "Our Mission", href: "/#our-mission" },
  { label: "What We Do", href: "/#what-we-do" },
  { label: "Team", href: "/#who-we-are-2" },
  { label: "Press", href: "/press" },
];

function Caret({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      style={{
        display: "inline-block",
        marginLeft: 6,
        verticalAlign: "middle",
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform .2s",
      }}
    >
      <path
        d="M2 4l3 3 3-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
    </svg>
  );
}

function WhoWeAreDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => setOpen(false), 200);
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
      cancelClose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
      style={{ position: "relative", display: "inline-block" }}
    >
      <button
        type="button"
        className="nav-link"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
          appearance: "none",
          WebkitAppearance: "none",
          background: "none",
          border: 0,
          padding: 0,
          cursor: "pointer",
        }}
      >
        WHO WE ARE
        <Caret open={open} />
      </button>
      <div
        role="menu"
        hidden={!open}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        style={{
          position: "absolute",
          top: "100%",
          left: 0,
          minWidth: "180px",
          backgroundColor: "var(--blue-violet)",
          padding: "12px 16px",
          display: open ? "flex" : "none",
          flexDirection: "column",
          gap: "10px",
          zIndex: 200,
        }}
      >
        {WHO_WE_ARE_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            role="menuitem"
            className="nav-link"
            style={{ marginLeft: 0, marginRight: 0, whiteSpace: "nowrap" }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Navigation() {
  return (
    <div className="navigation">
      <a href="/" className="btn_logo w-inline-block">
        <img
          src="/images/logo_us-united_white_cropped.svg"
          loading="eager"
          alt=""
          className="img_logo"
        />
      </a>
      <div className="links-wrapper">
        <WhoWeAreDropdown />
        <a href="/unity-pledge" className="nav-link">PLEDGE</a>
        <a href="/unity-seats" className="nav-link">UNITY SEATS</a>
        <a href="/30-for-us" className="nav-link">30 FOR US</a>
        <a href="/speaking" className="nav-link">SPEAKING</a>
        <a href="/sheriff-unity-network" className="nav-link">SUN</a>
        <a href="/holiday-spectacular" className="nav-link">HOLIDAY SPECTACULAR</a>
        <a href="/unity-in-action-road-trip" id="Road-Trip" className="nav-link">ROAD TRIP</a>
        <a href="/us-national-unity-day" id="Road-Trip" className="nav-link">NATIONAL UNITY DAY</a>
        <a
          href="https://us-united-org.myshopify.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="donate-btn_navbar w-button"
        >
          DONATE
        </a>
      </div>
      <div
        data-w-id="426b004a-4a89-d288-59e0-d42e1665fd20"
        data-is-ix2-target="1"
        className="icn_nav"
        data-animation-type="lottie"
        data-src="/documents/icn_menu_white.json"
        data-loop="0"
        data-direction="1"
        data-autoplay="0"
        data-renderer="svg"
        data-default-duration="10"
        data-duration="0"
        data-loading="eager"
        data-ix2-initial-state="10"
      ></div>
    </div>
  );
}
