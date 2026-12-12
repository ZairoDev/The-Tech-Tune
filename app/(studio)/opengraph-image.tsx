import { ImageResponse } from "next/og";
import { WaveMark } from "@/components/studio/art";

export const alt = "The Tech Tune — We make digital click.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "55px 64px", background: "#f8f4e9", color: "#181716" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 35, fontWeight: 700 }}><WaveMark width={48} height={38} color="#bc422f" /> The Tech Tune.</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", fontWeight: 700, fontSize: 98, letterSpacing: -8, lineHeight: 1 }}><span>We make</span><span>digital click.</span></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 300, height: 300, borderRadius: 150, background: "#181716", border: "26px solid #b6a4ef" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 112, height: 112, borderRadius: 56, background: "#ff694b" }}><WaveMark width={68} height={50} /></div>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 27 }}>Design · Technology · Growth</div>
    </div>,
    size,
  );
}
