import { ImageResponse } from "next/og";

export const alt = "Ember & Jade — Fire. Craft. Ritual.";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(120% 100% at 50% 30%, #1c0f0e 0%, #0a0a0a 70%)",
          color: "#edeae3",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", color: "#b08d57", letterSpacing: 8, fontSize: 22, textTransform: "uppercase" }}>
          Cantonese · Open Fire · Reservation Led
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 120, letterSpacing: 4 }}>
          Ember &amp; Jade
        </div>
        <div style={{ display: "flex", marginTop: 8, fontSize: 44, color: "#b08d57" }}>
          焰玉
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#a39c8f" }}>
          Fire. Craft. Ritual.
        </div>
      </div>
    ),
    { ...size },
  );
}
