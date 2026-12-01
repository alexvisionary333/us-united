"use client";

// Desktop-only top nav. The Webflow CSS rule
// `.links-wrapper { display: none }` at @media (max-width: 991px)
// already hides this entire links row on mobile/tablet. On those
// viewports, components/MobileNav.tsx renders its own hamburger +
// slide-in drawer. The Lottie hamburger that used to live here
// (`.icn_nav`) was a dead element — its IX2 metadata was missing
// from our Webflow port so taps did nothing — and is now removed.
//
// Dropdowns (WHO WE ARE, PROGRAMS) only need to work on desktop;
// mobile gets accordion versions inside MobileNav.

import { useEffect, useRef, useState } from "react";

type DropdownItem = { label: string; href: string };

const WHO_WE_ARE_ITEMS: DropdownItem[] = [
  { label: "Our Mission", href: "/#our-mission" },
  { label: "What We Do", href: "/#what-we-do" },
  { label: "Team", href: "/#who-we-are-2" },
  { label: "Press", href: "/press" },
];

const PROGRAMS_ITEMS: DropdownItem[] = [
  { label: "Break the Algorithm", href: "/break-the-algorithm" },
  { label: "Holiday Spectacular", href: "/holiday-spectacular" },
  { label: "National Unity Day", href: "/us-national-unity-day" },
  { label: "Unity in Action Road Trip", href: "/unity-in-action-road-trip" },
  { label: "Documentary", href: "/unity-in-action-road-trip" },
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

function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: DropdownItem[];
}) {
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
      className="nav-dropdown"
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
        {label}
        <Caret open={open} />
      </button>
      <div
        role="menu"
        hidden={!open}
        className="nav-dropdown-panel"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        style={{
          position: "absolute",
          top: "100%",
          left: 0,
          minWidth: "200px",
          backgroundColor: "var(--blue-violet)",
          padding: "12px 16px",
          display: open ? "flex" : "none",
          flexDirection: "column",
          gap: "10px",
          zIndex: 200,
        }}
      >
        {items.map((item) => (
          <a
            key={`${item.label}-${item.href}`}
            href={item.href}
            role="menuitem"
            className="nav-link"
            onClick={() => setOpen(false)}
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
          alt="US United"
          className="img_logo"
        />
      </a>
      <div className="links-wrapper">
        <NavDropdown label="WHO WE ARE" items={WHO_WE_ARE_ITEMS} />
        <a href="/unity-pledge" className="nav-link">PLEDGE</a>
        <a href="/unity-seats" className="nav-link">UNITY SEATS</a>
        <a href="/30-for-us" className="nav-link">30 FOR US</a>
        <a href="/sheriff-unity-network" className="nav-link">SUN</a>
        <NavDropdown label="PROGRAMS" items={PROGRAMS_ITEMS} />
        <a href="/speaking" className="nav-link">SPEAKING</a>
        <a
          href="https://us-united-org.myshopify.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="donate-btn_navbar w-button"
        >
          DONATE
        </a>
      </div>
    </div>
  );
}
