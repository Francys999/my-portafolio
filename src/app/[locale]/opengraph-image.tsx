import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { getDictionary, isLocale, locales, defaultLocale } from "@/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Francys";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Uses the renderer's built-in font rather than fetching Archivo at build
 * time — a share image is not worth a build that fails when the network does.
 */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : defaultLocale);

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
          <span style={{ color: "#4a78e8" }}>{dict.hero.statement}</span>
          <span>{dict.hero.availability}</span>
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
            <div style={{ fontSize: 34, color: "#8a8781" }}>
              {dict.hero.roles[0]}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#78746b",
          }}
        >
          {dict.threads.map((thread) => (
            <span key={thread}>{thread}</span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
