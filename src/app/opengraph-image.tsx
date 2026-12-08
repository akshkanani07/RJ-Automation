import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "RJ Automation — practical AI and workflow automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "72px",
      color: "white",
      background: "radial-gradient(circle at 82% 18%, rgba(124,58,237,.38), transparent 32%), radial-gradient(circle at 14% 82%, rgba(16,185,129,.28), transparent 34%), linear-gradient(135deg,#0b1020,#111a3a)",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", width: 54, height: 54, alignItems: "center", justifyContent: "center", borderRadius: 18, background: "#10b981", color: "#0b1020", fontSize: 24, fontWeight: 800 }}>RJ</div>
        <span style={{ fontSize: 24, fontWeight: 700 }}>{site.name}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ color: "#e7b65c", fontSize: 18, letterSpacing: 4 }}>AI · WORKFLOWS · SOFTWARE</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900, fontSize: 68, fontWeight: 700, lineHeight: 1.08 }}>Less busywork.<br />More room to grow.</div>
        <div style={{ color: "rgba(255,255,255,.72)", fontSize: 25 }}>Practical automation, built around how your business works.</div>
      </div>
      <div style={{ display: "flex", color: "rgba(255,255,255,.54)", fontSize: 17 }}>{site.url.replace(/^https?:\/\//, "")}</div>
    </div>,
    { ...size },
  );
}
