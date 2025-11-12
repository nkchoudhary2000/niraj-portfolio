import { ImageResponse } from "next/og";

export const runtime = "edge";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg,#312e81,#1f2937)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 60, fontWeight: 600 }}>Niraj Choudhary</div>
        <div style={{ fontSize: 36, maxWidth: "80%" }}>
          Python Developer | FastAPI | Firebase | Next.js
        </div>
        <div style={{ fontSize: 28 }}>
          I build fast, reliable Python backends.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
