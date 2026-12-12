import { ImageResponse } from "next/og";
import { addressLine, site } from "@/lib/site";

export const alt = "Smartguru – WPS services for UAE companies: salary processing and WPS file preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share image shown when the link is posted on WhatsApp, Facebook, LinkedIn and X. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0f1730",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 700, color: "#3ccb6c" }}>
          <div style={{ width: 22, height: 22, borderRadius: 5, background: "#1faa4f", marginRight: 16 }} />
          {site.name} · Wage Protection System (WPS) support
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>WPS Services for UAE Companies</div>
          <div style={{ width: 300, height: 12, borderRadius: 6, background: "#1faa4f", marginTop: 28 }} />
          <div style={{ fontSize: 38, marginTop: 30, color: "#cdd5e6" }}>Simplify your monthly salary processing</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#cdd5e6" }}>{addressLine}</div>
      </div>
    ),
    size,
  );
}
