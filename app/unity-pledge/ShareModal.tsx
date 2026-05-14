"use client";

// Share modal opened automatically after a successful pledge submission.
// Brand purple panel on rgba(0,0,0,0.7) backdrop, sharp corners, white type.
// Focus trap + Escape close + backdrop click close + body scroll lock.
// Stays open after share-button clicks (user can share to multiple
// platforms in one visit). Once closed, parent unmounts it.

import { useEffect, useRef, useState } from "react";

const SHARE_URL = "https://us-united.org/unity-pledge";
const SHARE_MESSAGE =
  "I just took the @USUnited Unity Pledge and committed to building commUNITY. Take the pledge: us-united.org/unity-pledge #UnityStartsWithUs";

const HEADING_ID = "share-modal-heading";

function PlatformIcon({ name }: { name: "x" | "facebook" | "instagram" | "tiktok" }) {
  const common = {
    width: 18,
    height: 18,
    fill: "currentColor",
    "aria-hidden": true as const,
  };
  switch (name) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M18.244 2H21l-6.55 7.49L22 22h-6.797l-5.32-6.96L3.8 22H1.04l7.01-8.014L1 2h6.92l4.79 6.34L18.244 2Zm-1.19 18.4h1.86L7.06 3.51H5.12l11.934 16.89Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9V12.06h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.71 3.71 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.71 3.71 0 0 1-1.38-.9 3.71 3.71 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.87 5.87 0 0 0-2.13 1.38A5.87 5.87 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.73 1.46 1.38 2.13a5.87 5.87 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.87 5.87 0 0 0 2.13-1.38 5.87 5.87 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.38-2.13A5.87 5.87 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.1 20.1a6.34 6.34 0 0 0 10.86-4.43V9.01a8.16 8.16 0 0 0 4.77 1.52V7.08a4.85 4.85 0 0 1-1.14-.39Z" />
        </svg>
      );
  }
}

export default function ShareModal({ onClose }: { onClose: () => void }) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Focus the close button on mount, lock body scroll, listen for Escape.
  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      // Trap focus within the dialog.
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, textarea, select',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [onClose]);

  const showHint = (text: string) => {
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    setHint(text);
    hintTimerRef.current = setTimeout(() => setHint(null), 3000);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_MESSAGE);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      showHint("Could not copy — please copy the text manually");
    }
  };

  const onTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_MESSAGE)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const onFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}&quote=${encodeURIComponent(SHARE_MESSAGE)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const onInstagram = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_MESSAGE);
    } catch {
      // clipboard may be blocked — open Instagram anyway
    }
    showHint("Message copied — opening Instagram…");
    setTimeout(() => {
      window.open("https://www.instagram.com", "_blank", "noopener,noreferrer");
    }, 800);
  };

  const onTikTok = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_MESSAGE);
    } catch {
      // ignore
    }
    showHint("Message copied — opening TikTok…");
    setTimeout(() => {
      window.open("https://www.tiktok.com", "_blank", "noopener,noreferrer");
    }, 800);
  };

  // Backdrop click closes; clicks inside the dialog don't bubble through.
  const onBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onClick={onBackdrop}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        zIndex: 1000,
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={HEADING_ID}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 600,
          backgroundColor: "#6624ee",
          color: "#fff",
          padding: "40px 32px",
        }}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close share dialog"
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "none",
            border: 0,
            padding: 0,
            color: "#fff",
            cursor: "pointer",
            fontSize: 24,
            lineHeight: 1,
            appearance: "none",
            WebkitAppearance: "none",
          }}
        >
          ✕
        </button>

        <h2
          id={HEADING_ID}
          style={{
            margin: 0,
            fontFamily: '"Futurastd Condensed", sans-serif',
            fontWeight: 700,
            fontSize: "clamp(28px, 3.4vw, 44px)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 1.05,
          }}
        >
          Change the Algorithm
        </h2>

        <p
          style={{
            marginTop: 16,
            marginBottom: 24,
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: 16,
            lineHeight: 1.5,
          }}
        >
          Share that you took the Unity Pledge and help unity-positive
          stories spread further than divisive ones. By taking the pledge,
          you&apos;ve also committed to sharing at least one act of compassion or kindness
          story per week. Start now by telling your network you joined US
          United.
        </p>

        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.2)",
            padding: 16,
            color: "#fff",
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: 14,
            lineHeight: 1.5,
            marginBottom: 24,
          }}
        >
          {SHARE_MESSAGE}
        </div>

        <button
          type="button"
          onClick={onCopy}
          aria-live="polite"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            width: "100%",
            padding: "14px 16px",
            marginBottom: 16,
            background: copied ? "#fff" : "transparent",
            border: "2px solid #fff",
            color: copied ? "#6624ee" : "#fff",
            fontFamily: '"Futurastd Condensed", sans-serif',
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            appearance: "none",
            WebkitAppearance: "none",
            transition: "background-color .15s, color .15s",
          }}
        >
          {copied ? "Copied! ✓" : "Copy Pledge Text"}
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 12,
          }}
        >
          <ShareButton onClick={onTwitter} icon="x" label="X" />
          <ShareButton onClick={onFacebook} icon="facebook" label="Facebook" />
          <ShareButton onClick={onInstagram} icon="instagram" label="Instagram" />
          <ShareButton onClick={onTikTok} icon="tiktok" label="TikTok" />
        </div>

        <div
          role="status"
          aria-live="polite"
          style={{
            minHeight: 24,
            marginTop: 16,
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: 14,
            letterSpacing: "0.04em",
            textAlign: "center",
            opacity: hint ? 1 : 0,
            transition: "opacity .2s",
          }}
        >
          {hint ?? " "}
        </div>
      </div>
    </div>
  );
}

function ShareButton({
  onClick,
  icon,
  label,
}: {
  onClick: () => void;
  icon: "x" | "facebook" | "instagram" | "tiktok";
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        padding: "14px 16px",
        background: "transparent",
        border: "2px solid #fff",
        color: "#fff",
        fontFamily: '"Futurastd Condensed", sans-serif',
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
      }}
    >
      <PlatformIcon name={icon} />
      {label}
    </button>
  );
}
