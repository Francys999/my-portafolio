import { site } from "@/data/site";
import type { Dictionary } from "@/i18n";
import { Marquee } from "@/components/ui/Marquee";
import { HeroField } from "./HeroField";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero } = dict;

  return (
    <>
      <section
        id="inicio"
        aria-label={dict.nav.home}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
      >
        <HeroField />

        <div className="wrap relative z-10 flex justify-end">
          <span
            className="label-micro enter flex items-center gap-2 text-ash"
            style={{ "--enter-delay": "140ms" } as React.CSSProperties}
          >
            <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
            {hero.availability}
          </span>
        </div>

        <div className="wrap relative z-10 py-10">
          <p
            className="label enter mb-6 text-signal sm:mb-8"
            style={{ "--enter-delay": "220ms" } as React.CSSProperties}
          >
            {hero.statement}
          </p>

          <h1 className="mask-line">
            <span
              className="enter block font-display text-mega font-semibold text-bone uppercase"
              style={
                {
                  "--enter-delay": "300ms",
                  "--enter-y": "0.4em",
                } as React.CSSProperties
              }
            >
              {site.name}
            </span>
            <span className="sr-only">, {hero.roles[0]}</span>
          </h1>

          <div
            className="enter mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ "--enter-delay": "520ms" } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className="h-px w-full bg-line-strong sm:flex-1"
            />
            <span className="label-micro text-dust">{hero.study}</span>
          </div>

          <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-12">
            <ul className="lg:col-span-7">
              {hero.roles.map((role, i) => {
                const accent = i === hero.roles.length - 1;
                return (
                  <li
                    key={role}
                    className="enter flex items-baseline gap-4 border-b border-line py-3 sm:gap-6"
                    style={
                      {
                        "--enter-delay": `${580 + i * 80}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <span
                      className={`label-micro ${
                        accent ? "text-signal" : "text-dust"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.05rem,2.4vw,1.75rem)] leading-none font-medium tracking-[-0.03em] uppercase ${
                        accent ? "text-signal" : "text-bone"
                      }`}
                    >
                      {role}
                    </span>
                    {accent ? (
                      <span className="label-micro ml-auto hidden text-dust sm:block">
                        {hero.roleNote}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div
              className="enter lg:col-span-4 lg:col-start-9"
              style={{ "--enter-delay": "820ms" } as React.CSSProperties}
            >
              <p className="max-w-md text-lead font-light text-ash">
                {hero.lead}
              </p>
            </div>
          </div>
        </div>

        <div
          className="wrap enter relative z-10 flex items-end justify-between"
          style={{ "--enter-delay": "940ms" } as React.CSSProperties}
        >
          <a
            href="#about"
            className="label group flex items-center gap-3 text-ash transition-colors duration-300 hover:text-bone"
          >
            <span
              aria-hidden="true"
              className="block h-6 w-px origin-top bg-line-strong transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-150"
            />
            {hero.scroll}
          </a>

          <span className="label-micro flex items-center gap-2 text-ash">
            <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
            {hero.status}
          </span>
        </div>
      </section>

      <div className="border-y border-line py-5 sm:py-7">
        <Marquee items={dict.threads} duration={38} />
      </div>
    </>
  );
}
