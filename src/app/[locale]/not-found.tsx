import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary, defaultLocale } from "@/i18n";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

/**
 * `not-found` cannot read route params, so it speaks the site's primary
 * language. The link home goes to /es for the same reason.
 */
export default function NotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <section className="flex min-h-[80svh] items-center pt-28 pb-20">
      <div className="wrap">
        <p className="label mb-5 text-signal">{dict.notFound.code}</p>

        <h1 className="text-display font-semibold whitespace-pre-line">
          {dict.notFound.title}
        </h1>

        <p className="mt-7 max-w-[42ch] text-lead font-light text-ash">
          {dict.notFound.body}
        </p>

        <Link
          href={`/${defaultLocale}`}
          className="label group mt-10 inline-flex items-center gap-3 text-bone"
        >
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
          >
            ←
          </span>
          <span className="link-draw">{dict.notFound.back}</span>
        </Link>
      </div>
    </section>
  );
}
