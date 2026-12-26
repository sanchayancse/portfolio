import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Sanchayan Das, Engineering Lead and Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80,
        background: "linear-gradient(135deg, #0B1026 0%, #3b1d8f 60%, #be3a8f 100%)", color: "white" }}>
        <div style={{ fontSize: 88, fontWeight: 800 }}>Sanchayan Das</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#67e8f9" }}>Engineering Lead and Next.js Developer</div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#e2e8f0" }}>Sitecore XM Cloud, Optimizely SaaS CMS, React, Node.js</div>
      </div>
    ),
    size
  );
}
