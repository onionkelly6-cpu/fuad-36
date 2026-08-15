// Shared visual for app/opengraph-image.tsx and app/twitter-image.tsx —
// keeps the two social-card renders in sync with one definition.

export function OgImageContent() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px 96px",
        background: "#16213e",
        color: "#f6f4ee",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            border: "3px solid #f6f4ee",
            background: "#f6f4ee",
            color: "#16213e",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          Z
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>Zenith</span>
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 6,
              color: "#dfb46c",
              marginTop: 4,
            }}
          >
            HOME HUB
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          width: 84,
          height: 6,
          background: "#c1440e",
          margin: "44px 0 36px",
        }}
      />

      <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.15 }}>
        Distinctive Homes,
      </div>
      <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.15 }}>
        Trusted Guidance
      </div>

      <div style={{ display: "flex", fontSize: 24, color: "#a8acb8", marginTop: 32 }}>
        Curated listings and award-winning agents
      </div>
    </div>
  );
}
