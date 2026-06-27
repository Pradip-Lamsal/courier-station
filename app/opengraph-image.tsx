import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Courier Station — domestic parcel delivery across Nepal";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg,#0048F0 0%,#071D40 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "rgba(255,255,255,0.14)",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            CS
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>Courier Station</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Delivering What Matters, Across Nepal.
          </div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.82)", maxWidth: 880 }}>
            Fast, tracked domestic delivery &amp; Cash-on-Delivery settlement to all 77 districts.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            fontSize: 26,
            fontWeight: 600,
            color: "rgba(255,255,255,0.92)",
          }}
        >
          <div style={{ display: "flex" }}>1.2M+ parcels delivered</div>
          <div style={{ display: "flex" }}>98% on-time</div>
          <div style={{ display: "flex" }}>77 districts</div>
        </div>
      </div>
    ),
    size,
  );
}
