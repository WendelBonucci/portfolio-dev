import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 76, background: "#110d0a", color: "#f3eee8" }}><div style={{ display: "flex", fontSize: 28, color: "#d5a15d", letterSpacing: 5 }}>WB. / PORTFOLIO</div><div style={{ display: "flex", marginTop: 40, fontSize: 84, fontWeight: 700 }}>Wendell Bonucci</div><div style={{ display: "flex", marginTop: 18, fontSize: 36, color: "#b9a895" }}>Full Stack Software Developer</div><div style={{ display: "flex", marginTop: 60, fontSize: 26, color: "#a3b08d" }}>Web · Software · Applied AI</div></div>, size);
}
