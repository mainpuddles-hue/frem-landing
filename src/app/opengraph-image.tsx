import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Frem — Pohjolan paikalliset tapahtumat";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FAFAFA",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#0A0A0A",
            letterSpacing: "-2px",
          }}
        >
          frem
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#666666",
            marginTop: 16,
          }}
        >
          Pohjolan paikalliset tapahtumat
        </div>
      </div>
    ),
    { ...size }
  );
}
