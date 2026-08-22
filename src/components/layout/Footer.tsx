import Link from "next/link";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="label-micro text-dust">
          © {new Date().getFullYear()} {site.name}
        </p>

        <p className="label-micro hidden text-dust md:block">
          {dict.footer.rights}
        </p>

        <Link href={`/${locale}#inicio`} className="label-micro text-ash link-draw">
          {dict.nav.backToTop} ↑
        </Link>
      </div>
    </footer>
  );
}
