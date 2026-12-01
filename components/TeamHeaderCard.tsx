// First card in each team-grid row. Reuses the .member outer (350px tall,
// 32px padding, same grid-cell sizing as a teammate card) so the grid
// auto-fit math treats it as just another column. The .name.header CSS
// rule (us-united.webflow.css ~line 936) supplies the big 40px text with
// noise-texture.webp clipped to the glyphs — that's the existing brand
// treatment for in-grid section headings.

export default function TeamHeaderCard({
  heading,
  wide = false,
}: {
  heading: string;
  // wide: span two grid columns so an uneven member count still fills
  // every row (see .member--wide in app/page.tsx).
  wide?: boolean;
}) {
  return (
    <div
      role="listitem"
      className={`member w-dyn-item${wide ? " member--wide" : ""}`}
      style={{ backgroundColor: "#333" }}
    >
      <div
        className="member_link w-inline-block"
        style={{ justifyContent: "flex-start" }}
      >
        <div
          className="text-wrapper"
          style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}
        >
          <img
            src="/images/logo_us-united_white_cropped.svg"
            loading="lazy"
            alt="US United"
            style={{ width: 80, height: "auto" }}
          />
          <div className="name header">{heading}</div>
        </div>
      </div>
    </div>
  );
}
