"use client";

// Standalone mobile nav. Renders ONLY at ≤991px (the existing Webflow
// tablet+mobile breakpoint). Independent of the desktop Navigation
// component — own hamburger button, own slide-in overlay, own React-
// controlled accordion submenus. No Webflow IX2 / w-nav dependency.
//
// The desktop nav (components/Navigation.tsx) already gets hidden by
// the Webflow CSS rule `.links-wrapper { display: none }` at
// max-width 991px. We hide its broken Lottie hamburger by removing it
// from Navigation entirely (see Navigation.tsx changes in this batch).
//
// Renders nothing on desktop; the entire wrapper carries `display: none`
// above the breakpoint via scoped CSS at the bottom.

import { useEffect, useState } from "react";

type Item =
  | { kind: "link"; label: string; href: string; external?: boolean }
  | { kind: "submenu"; label: string; items: { label: string; href: string }[] };

const ITEMS: Item[] = [
  {
    kind: "submenu",
    label: "Who We Are",
    items: [
      { label: "Our Mission", href: "/#our-mission" },
      { label: "What We Do", href: "/#what-we-do" },
      { label: "Team", href: "/#who-we-are-2" },
      { label: "Press", href: "/press" },
    ],
  },
  { kind: "link", label: "Pledge", href: "/unity-pledge" },
  { kind: "link", label: "Unity Seats", href: "/unity-seats" },
  { kind: "link", label: "30 For US", href: "/30-for-us" },
  { kind: "link", label: "SUN", href: "/sheriff-unity-network" },
  {
    kind: "submenu",
    label: "Programs",
    items: [
      { label: "Break the Algorithm", href: "/break-the-algorithm" },
      { label: "Holiday Spectacular", href: "/holiday-spectacular" },
      { label: "National Unity Day", href: "/us-national-unity-day" },
      { label: "Unity in Action Road Trip", href: "/unity-in-action-road-trip" },
      { label: "Documentary", href: "/unity-in-action-road-trip" },
    ],
  },
  { kind: "link", label: "Speaking", href: "/speaking" },
  {
    kind: "link",
    label: "Donate",
    href: "https://us-united-org.myshopify.com/",
    external: true,
  },
];

const SCOPED_CSS = `
  /* hide on desktop entirely */
  .m-nav { display: none; }
  /* on the Webflow tablet/mobile breakpoint, show our nav + hide
     the desktop nav's Lottie hamburger (kept in DOM for SSR
     parity but never visible at this breakpoint). */
  @media (max-width: 991px) {
    .m-nav { display: block; }
    .navigation .icn_nav { display: none !important; }
  }
  .m-nav-toggle {
    position: fixed;
    top: 16px;
    right: 16px;
    width: 44px;
    height: 44px;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 0;
    padding: 0;
    margin: 0;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }
  .m-nav-toggle:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
  .m-nav-icon {
    width: 28px;
    height: 22px;
    position: relative;
  }
  .m-nav-icon span {
    position: absolute;
    left: 0;
    right: 0;
    height: 2.5px;
    background-color: #fff;
    transition: transform .25s, top .25s, opacity .2s;
  }
  .m-nav-icon span:nth-child(1) { top: 0; }
  .m-nav-icon span:nth-child(2) { top: 50%; transform: translateY(-50%); }
  .m-nav-icon span:nth-child(3) { top: calc(100% - 2.5px); }
  .m-nav-icon.open span:nth-child(1) {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }
  .m-nav-icon.open span:nth-child(2) {
    opacity: 0;
  }
  .m-nav-icon.open span:nth-child(3) {
    top: 50%;
    transform: translateY(-50%) rotate(-45deg);
  }
  /* drawer */
  .m-nav-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1050;
    opacity: 0;
    pointer-events: none;
    transition: opacity .2s;
  }
  .m-nav-backdrop.open {
    opacity: 1;
    pointer-events: auto;
  }
  .m-nav-panel {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 86%;
    max-width: 420px;
    background-color: var(--blue-violet);
    z-index: 1080;
    transform: translateX(100%);
    transition: transform .25s ease-out;
    overflow-y: auto;
    padding: 80px 24px 32px;
    -webkit-overflow-scrolling: touch;
  }
  .m-nav-panel.open {
    transform: translateX(0);
  }
  .m-nav-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .m-nav-item {
    display: block;
  }
  .m-nav-link,
  .m-nav-submenu-trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 16px 0;
    color: #fff;
    font-family: "Futurastd Condensed", sans-serif;
    font-weight: 700;
    font-size: 18px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    background: transparent;
    border: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    text-align: left;
  }
  .m-nav-link.donate {
    color: #6624ee;
    background-color: #fff;
    border: 0;
    padding: 16px 20px;
    margin-top: 12px;
    justify-content: center;
  }
  .m-nav-chevron {
    width: 14px;
    height: 14px;
    transition: transform .2s;
    flex-shrink: 0;
  }
  .m-nav-chevron.open {
    transform: rotate(180deg);
  }
  .m-nav-submenu {
    overflow: hidden;
    max-height: 0;
    transition: max-height .25s ease-out;
  }
  .m-nav-submenu.open {
    max-height: 320px;
  }
  .m-nav-submenu-list {
    display: flex;
    flex-direction: column;
    padding: 4px 16px 8px;
    gap: 2px;
    list-style: none;
    margin: 0;
  }
  .m-nav-submenu-link {
    display: block;
    padding: 12px 0;
    color: rgba(255, 255, 255, 0.85);
    font-family: "Futurastd book", sans-serif;
    font-weight: 400;
    font-size: 16px;
    text-decoration: none;
  }
  body.m-nav-open {
    overflow: hidden;
  }
`;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`m-nav-chevron${open ? " open" : ""}`}
      viewBox="0 0 14 14"
      aria-hidden="true"
    >
      <path
        d="M3 5l4 4 4-4"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  useEffect(() => {
    if (open) document.body.classList.add("m-nav-open");
    else document.body.classList.remove("m-nav-open");

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onResize() {
      if (window.innerWidth > 991) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("m-nav-open");
    };
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <div className="m-nav">
      <style dangerouslySetInnerHTML={{ __html: SCOPED_CSS }} />
      <button
        type="button"
        className="m-nav-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="m-nav-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`m-nav-icon${open ? " open" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        className={`m-nav-backdrop${open ? " open" : ""}`}
        onClick={closeAll}
        aria-hidden="true"
      />

      <nav
        id="m-nav-panel"
        className={`m-nav-panel${open ? " open" : ""}`}
        aria-label="Mobile navigation"
      >
        <ul className="m-nav-list">
          {ITEMS.map((item) => {
            if (item.kind === "link") {
              const isDonate = item.label === "Donate";
              return (
                <li key={item.label} className="m-nav-item">
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`m-nav-link${isDonate ? " donate" : ""}`}
                    onClick={closeAll}
                  >
                    {item.label}
                  </a>
                </li>
              );
            }
            const isOpen = openSubmenu === item.label;
            return (
              <li key={item.label} className="m-nav-item">
                <button
                  type="button"
                  className="m-nav-submenu-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`m-nav-sub-${item.label}`}
                  onClick={() =>
                    setOpenSubmenu(isOpen ? null : item.label)
                  }
                >
                  <span>{item.label}</span>
                  <Chevron open={isOpen} />
                </button>
                <div
                  id={`m-nav-sub-${item.label}`}
                  className={`m-nav-submenu${isOpen ? " open" : ""}`}
                >
                  <ul className="m-nav-submenu-list">
                    {item.items.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          className="m-nav-submenu-link"
                          onClick={closeAll}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
