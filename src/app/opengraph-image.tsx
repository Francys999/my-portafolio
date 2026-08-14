import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The share card. Same grammar as the site: black, one accent, a technical
 * label row, a name that fills the frame.
 *
 * Deliberately uses the renderer's built-in font rather than fetching
 * Archivo at build time — a share image is not worth a build that can fail
 * when the network does.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          color: "#e9e7e2",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          border: "1px solid rgba(233,231,226,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8a8781",
          }}
        >
          <span style={{ color: "#4a78e8" }}>{site.statement}</span>
          <span>{site.availability}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 190,
              lineHeight: 0.9,
              letterSpacing: -8,
              fontWeight: 700,
            }}
          >
            {site.name.toUpperCase()}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginTop: 36,
            }}
          >
            <div style={{ width: 120, height: 2, background: "#4a78e8" }} />
            <div style={{ fontSize: 34, color: "#8a8781" }}>{site.role}</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#4a4844",
          }}
        >
          <span>Software</span>
          <span>AI</span>
          <span>Vibecoding</span>
          <span>Creativity</span>
          <span>Music</span>
          <span>Sport</span>
        </div>
      </div>
    ),
    size,
  );
}
