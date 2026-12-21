import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kodfinity: Engineering Beyond Limits.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/kodfinity-dark-accent.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#101014",
          color: "#f5f5f7",
          backgroundImage:
            "linear-gradient(rgba(245,245,247,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,247,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={340} height={100} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>Engineering</div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 600, letterSpacing: -4, lineHeight: 1.05 }}>
            Beyond&nbsp;<span style={{ color: "#7545ff" }}>Limits.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#8d8d99" }}>
            Web · Mobile · Custom software · AI · Cloud · Quality assurance
          </div>
        </div>
      </div>
    ),
    size,
  );
}
