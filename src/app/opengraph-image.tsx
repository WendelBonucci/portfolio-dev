import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 76, background: "#0f0f0f", color: "#f5f5f5" }}><div style={{ display: "flex", fontSize: 28, color: "#00baff", letterSpacing: 5 }}>WB. / PORTFOLIO</div><div style={{ display: "flex", marginTop: 40, fontSize: 84, fontWeight: 700 }}>Wendell Bonucci</div><div style={{ display: "flex", marginTop: 18, fontSize: 36, color: "#ababab" }}>Full Stack Software Developer</div><div style={{ display: "flex", marginTop: 60, fontSize: 26, color: "#00baff" }}>Web · Software · Applied AI</div></div>, size);
}
