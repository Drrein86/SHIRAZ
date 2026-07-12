import { ImageResponse } from "next/og";

export const alt = "SHIRAZ — Luxury Jewelry";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #14110d 0%, #2a2318 100%)",
          color: "#f8f7f4",
        }}
      >
        <div style={{ fontSize: 72, letterSpacing: "0.35em", fontFamily: "serif" }}>SHIRAZ</div>
        <div style={{ marginTop: 16, fontSize: 22, color: "#b4915c", letterSpacing: "0.2em" }}>
          LUXURY JEWELRY
        </div>
      </div>
    ),
    { ...size },
  );
}
