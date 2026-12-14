import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Thijmen Koster — Mediavormgeven Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#EEEDE6",
          color: "#161815",
          padding: "56px 68px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(22, 24, 21, 0.16)",
            paddingBottom: "22px",
            fontSize: "18px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#6A6A62",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#161815",
              }}
            />
            <span>Mediavormgeven Portfolio</span>
          </div>
          <span>2025 / 2026</span>
        </div>

        {/* Center display */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "96px",
              fontWeight: 600,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Thijmen Koster</span>
            <span style={{ color: "#6A6A62" }}>Ontwerp dat klopt.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#45453F",
              marginTop: "6px",
            }}
          >
            Identiteiten · Verpakkingen · Magazines · Motion · Web
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(22, 24, 21, 0.16)",
            paddingTop: "22px",
            fontSize: "22px",
          }}
        >
          <span style={{ fontWeight: 600 }}>thijmenkoster.nl</span>
          <span style={{ color: "#6A6A62" }}>hallo@thijmenkoster.nl</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
