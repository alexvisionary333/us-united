// Placeholder for the team-photo .bg-img element used in the
// JOIN TEAM US / CHAMPIONS sections. Reuses the .bg-img className so all
// existing dimensions, positioning (absolute, inset:0, 100%x100%), and
// sharp corners apply. The CSS rule sets background-image to a generic
// Webflow CDN SVG and z-index:-1 — both overridden here so the initials
// render on top of a flat brand-cream block.
//
// When a real photo arrives, render <img src={photo} className="..." />
// in place of this component without restructuring.

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}

export default function InitialsAvatar({ name }: { name: string }) {
  const initials = getInitials(name);
  return (
    <div
      className="bg-img"
      aria-hidden="true"
      style={{
        zIndex: 0,
        backgroundImage: "none",
        backgroundColor: "#c0bfae",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: '"Futurastd Condensed", "Futurastd book", sans-serif',
          fontWeight: 700,
          fontSize: "5vw",
          letterSpacing: "0.05em",
          color: "#000",
          lineHeight: 1,
        }}
      >
        {initials}
      </span>
    </div>
  );
}
