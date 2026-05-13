// 16:9 placeholder block for upcoming video embeds. Same aspect-ratio
// treatment the homepage uses for the embedly iframe (padding-top
// 56.17% ≈ 16:9). Dark gray block, brand-typography title in white,
// "Video coming soon" subtitle. When an embed URL arrives, replace
// this component instance with an <iframe> using the same outer
// .w-video.w-embed wrapper.

export default function VideoPlaceholder({
  title,
  todo,
}: {
  title: string;
  todo?: string;
}) {
  return (
    <div
      className="w-video w-embed"
      data-todo={todo ?? undefined}
      style={{
        position: "relative",
        paddingTop: "56.17021276595745%",
        backgroundColor: "#333",
        maxWidth: 940,
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div
          style={{
            fontFamily: '"Futurastd Condensed", sans-serif',
            fontWeight: 700,
            fontSize: "clamp(18px, 2.6vw, 38px)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: '"Futurastd book", sans-serif',
            fontSize: "clamp(11px, 0.9vw, 14px)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: 0.7,
            marginTop: 16,
          }}
        >
          Video coming soon
        </div>
      </div>
    </div>
  );
}
