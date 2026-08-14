import type { Metadata, Viewport } from "next";
import { archivo, jetbrains } from "@/lib/fonts";
import { site } from "@/data/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Frame } from "@/components/layout/Frame";
import { Texture } from "@/components/system/Texture";
import { Cursor } from "@/components/system/Cursor";
import { RevealEngine } from "@/components/system/RevealEngine";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  keywords: [
    "Francys",
    "software developer",
    "creative developer",
    "vibecoding",
    "AI development",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "portfolio",
    "Francys Ninee",
    "sports technology",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/** Structured data so search results say "developer", not "web page". */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.legalName,
  alternateName: site.alias,
  url: site.url,
  jobTitle: "Software Developer",
  description: site.description,
  knowsAbout: [
    "Software development",
    "Artificial intelligence",
    "Web development",
    "Music production",
    "Sports technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // `js` arms the scroll-reveal styles. Rendered on the server so there is
    // no hydration mismatch and no inline script; the <noscript> below
    // disarms it, so content is never hidden behind an observer that can't run.
    <html lang="en" className={`js ${archivo.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <a
          href="#index"
          className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <Frame />
        <Texture />
        <Cursor />
        <RevealEngine />

        <Nav />

        <main>{children}</main>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
