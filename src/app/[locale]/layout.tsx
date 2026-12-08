import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { archivo, jetbrains } from "@/lib/fonts";
import { profileUrls, site } from "@/data/site";
import {
  getDictionary,
  isLocale,
  locales,
  localeTags,
  type Locale,
} from "@/i18n";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Frame } from "@/components/layout/Frame";
import { Texture } from "@/components/system/Texture";
import { Cursor } from "@/components/system/Cursor";
import { RevealEngine } from "@/components/system/RevealEngine";
import "../globals.css";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s — ${site.name}` },
    description: dict.meta.description,
    applicationName: site.name,
    authors: [{ name: site.legalName }],
    creator: site.legalName,
    alternates: {
      canonical: `/${locale}`,
      // Tells search engines these are the same page in two languages
      // rather than duplicate content.
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      locale: localeTags[locale].replace("-", "_"),
      url: `${site.url}/${locale}`,
      siteName: site.name,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.legalName,
    url: site.url,
    jobTitle: dict.hero.roles[0],
    description: dict.meta.description,
    email: "francis11444@gmail.com",
    sameAs: profileUrls,
    knowsLanguage: ["es", "en"],
  };

  return (
    <html
      lang={typedLocale}
      className={`js ${archivo.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <a
          href="#inicio"
          className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
        >
          {dict.nav.home}
        </a>

        <Frame />
        <Texture />
        <Cursor />
        <RevealEngine />

        <Nav locale={typedLocale} nav={dict.nav} />

        <main>{children}</main>
        <Footer locale={typedLocale} dict={dict} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
