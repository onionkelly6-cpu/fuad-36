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
        background: "#1b3428",
        color: "#f6f1e4",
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
            border: "3px solid #f6f1e4",
            background: "#f6f1e4",
            color: "#1b3428",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          C
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>Chesterfield</span>
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 6,
              color: "#e0b568",
              marginTop: 4,
            }}
          >
            HOMES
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

      <div style={{ display: "flex", fontSize: 24, color: "#b3ada0", marginTop: 32 }}>
        Curated listings and award-winning agents
      </div>
    </div>
  );
}
