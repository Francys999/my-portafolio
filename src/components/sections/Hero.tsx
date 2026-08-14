import { microcopy, site } from "@/data/site";
import { Clock } from "@/components/ui/Clock";
import { Marquee } from "@/components/ui/Marquee";
import { HeroField } from "./HeroField";

const ROLES = [
  { index: "01", label: "Software Developer", accent: false },
  { index: "02", label: "Creative Builder", accent: false },
  { index: "03", label: "Vibecoder", accent: true },
];

/** The through-line, said once as a list. */
const THREADS = [
  "Software",
  "AI",
  "Vibecoding",
  "Creativity",
  "Music",
  "Sport",
] as const;

export function Hero() {
  return (
    <>
      <section
        id="index"
        aria-label="Introduction"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
      >
        <HeroField />

        {/* --- top meta ---------------------------------------------------- */}
        <div className="wrap relative z-10 flex items-center justify-between">
          {/* Redundant with the nav on small screens, where the availability
              line is the one that has to survive. */}
          <span
            className="label-micro enter hidden text-dust sm:block"
            style={{ "--enter-delay": "120ms" } as React.CSSProperties}
          >
            00 / Index
          </span>
          <span
            className="label-micro enter flex items-center gap-2 text-ash"
            style={{ "--enter-delay": "200ms" } as React.CSSProperties}
          >
            <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
            {site.availability}
          </span>
        </div>

        {/* --- the name ---------------------------------------------------- */}
        <div className="wrap relative z-10 py-10">
          <p
            className="label enter mb-6 text-signal sm:mb-8"
            style={{ "--enter-delay": "260ms" } as React.CSSProperties}
          >
            {site.statement}
          </p>

          <h1 className="mask-line">
            <span
              className="enter block font-display text-mega font-semibold text-bone uppercase"
              style={
                {
                  "--enter-delay": "320ms",
                  "--enter-y": "0.4em",
                } as React.CSSProperties
              }
            >
              {site.name}
            </span>
            {/* The h1 reads as name + role to assistive tech; the comma keeps
                it from running the two together. */}
            <span className="sr-only">{`, ${site.role}`}</span>
          </h1>

          {/* Technical underline: the name measured like a drawing. */}
          <div
            className="enter mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ "--enter-delay": "560ms" } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className="h-px w-full bg-line-strong sm:flex-1"
            />
            <span className="label-micro text-dust">{site.study}</span>
          </div>

          <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-12">
            {/* roles */}
            <ul className="lg:col-span-7 lg:col-start-1">
              {ROLES.map((role, i) => (
                <li
                  key={role.index}
                  className="enter flex items-baseline gap-4 border-b border-line py-3 sm:gap-6"
                  style={
                    {
                      "--enter-delay": `${620 + i * 80}ms`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    className={`label-micro ${
                      role.accent ? "text-signal" : "text-dust"
                    }`}
                  >
                    {role.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(1.05rem,2.4vw,1.75rem)] leading-none font-medium tracking-[-0.03em] uppercase ${
                      role.accent ? "text-signal" : "text-bone"
                    }`}
                  >
                    {role.label}
                  </span>
                  {role.accent ? (
                    <span className="label-micro ml-auto hidden text-dust sm:block">
                      the difference
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>

            {/* positioning line */}
            <div
              className="enter lg:col-span-4 lg:col-start-9"
              style={{ "--enter-delay": "860ms" } as React.CSSProperties}
            >
              <p className="max-w-md text-lead font-light text-ash">
                I study{" "}
                <span className="text-bone">Software Design &amp; Development</span>{" "}
                and build at the intersection of code, AI and creativity —
                turning ideas into things that actually run.
              </p>
            </div>
          </div>
        </div>

        {/* --- bottom meta ------------------------------------------------- */}
        <div
          className="wrap enter relative z-10 flex items-end justify-between"
          style={{ "--enter-delay": "1000ms" } as React.CSSProperties}
        >
          <a
            href="#about"
            className="label group flex items-center gap-3 text-ash transition-colors duration-300 hover:text-bone"
          >
            <span
              aria-hidden="true"
              className="block h-6 w-px origin-top bg-line-strong transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-150"
            />
            Scroll
          </a>

          <div className="flex flex-col items-end gap-1.5">
            <span className="label-micro text-ash">{microcopy.status}</span>
            <Clock />
          </div>
        </div>
      </section>

      {/* --- the through-line, stated as one continuous list -------------- */}
      <div className="border-y border-line py-6 sm:py-8">
        <Marquee items={THREADS} duration={38} />
      </div>
    </>
  );
}
