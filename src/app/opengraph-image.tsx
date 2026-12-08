import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Vasavi Shopping Mall saree styling concepts from Godavarikhani, Telangana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#24151b",
          color: "#fff9f5",
          padding: 72,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 38, letterSpacing: 5, lineHeight: 1.1 }}>
          <span>VASAVI<span style={{ color: "#c99a42" }}>.</span></span>
          <span style={{ fontFamily: "sans-serif", fontSize: 15, letterSpacing: 6 }}>SHOPPING MALL</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 94, lineHeight: 0.96, letterSpacing: -2 }}>
          <span>Elegance woven</span>
          <span style={{ color: "#d98ba6", fontStyle: "italic" }}>in every thread.</span>
        </div>
        <div style={{ display: "flex", fontFamily: "sans-serif", fontSize: 21, color: "#fff9f5" }}>
          Godavarikhani, Telangana · AI-generated styling concepts
        </div>
      </div>
    ),
    size,
  );
}
