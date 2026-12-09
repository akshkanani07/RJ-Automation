import { ImageResponse } from "next/og";
import { getGeneratedCoverDesign } from "@/lib/generated-cover";
import { getProjectBySlug } from "@/lib/projects";

export const alt = "RJ Automation project illustration";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const design = getGeneratedCoverDesign(slug);
  const title = project?.title ?? "Illustrative automation workflow";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
          padding: "64px 72px",
          backgroundColor: design.background,
          color: "#0b1020",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", width: "54%", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 255,
              borderRadius: 999,
              border: "1px solid #ffffff",
              backgroundColor: "rgba(255,255,255,.82)",
              padding: "11px 18px",
              color: design.primary,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            RJ AUTOMATION
          </div>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#515b74" }}>
            A practical automation concept
          </div>
          {project?.isSample && (
            <div style={{ display: "flex", fontSize: 19, fontWeight: 700, color: "#805b1c" }}>
              Sample cover
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            width: 470,
            height: 410,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 32,
            border: "1px solid rgba(255,255,255,.85)",
            backgroundColor: "rgba(255,255,255,.42)",
          }}
        >
          <svg width="440" height="340" viewBox="0 0 540 400" fill="none">
            <defs>
              <linearGradient id={design.id} x1="72" y1="124" x2="468" y2="274" gradientUnits="userSpaceOnUse">
                <stop stopColor={design.primary} />
                <stop offset=".55" stopColor={design.secondary} />
                <stop offset="1" stopColor={design.highlight} />
              </linearGradient>
            </defs>
            <path d={design.path} stroke={`url(#${design.id})`} strokeWidth="5" strokeDasharray="9 10" strokeLinecap="round" />
            <rect x="178" y="62" width="184" height="276" rx="26" fill={design.surface} stroke="white" strokeWidth="3" />
            <rect x="200" y="90" width="80" height="9" rx="4.5" fill={design.primary} fillOpacity=".8" />
            <rect x="200" y="116" width="140" height="7" rx="3.5" fill={design.primary} fillOpacity=".15" />
            <rect x="200" y="139" width="112" height="7" rx="3.5" fill={design.primary} fillOpacity=".12" />
            <rect x="200" y="180" width="140" height="54" rx="14" fill={design.background} />
            <circle cx="221" cy="207" r="8" fill={design.secondary} fillOpacity=".7" />
            <rect x="240" y="199" width="78" height="7" rx="3.5" fill={design.primary} fillOpacity=".5" />
            <rect x="240" y="213" width="54" height="5" rx="2.5" fill={design.primary} fillOpacity=".22" />
            <rect x="200" y="250" width="140" height="54" rx="14" fill={design.background} />
            <circle cx="221" cy="277" r="8" fill={design.highlight} fillOpacity=".85" />
            <rect x="240" y="269" width="78" height="7" rx="3.5" fill={design.primary} fillOpacity=".5" />
            <rect x="240" y="283" width="54" height="5" rx="2.5" fill={design.primary} fillOpacity=".22" />
            {[{ x: 72, y: 124 }, { x: 270, y: 198 }, { x: 468, y: 274 }].map(({ x, y }, index) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="23" fill={design.surface} />
                <circle cx={x} cy={y} r="7" fill={index === 1 ? design.secondary : design.primary} />
              </g>
            ))}
          </svg>
        </div>
      </div>
    ),
    { ...size },
  );
}
