import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-32 pb-24">
      <div className="wrap">
        <p className="label mb-6 text-signal">Error 404</p>

        <h1 className="text-display font-semibold">
          This one doesn&apos;t
          <br />
          exist yet.
        </h1>

        <p className="mt-8 max-w-[42ch] text-lead font-light text-ash">
          Which, to be fair, is true of most things until somebody builds them.
        </p>

        <Link
          href="/"
          className="label group mt-12 inline-flex items-center gap-3 text-bone"
        >
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
          >
            ←
          </span>
          <span className="link-draw">Back to the index</span>
        </Link>
      </div>
    </section>
  );
}
