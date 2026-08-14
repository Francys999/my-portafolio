import { concepts, sport } from "@/data/sport";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Deliberately abstract: no axes, no values, no units.
 *
 * A chart with numbers on it would be a fabricated statistic. This is a
 * drawing of *effort trending upward* — a texture, and it says so by
 * refusing to label anything.
 */
function Trace() {
  return (
    <svg
      viewBox="0 0 600 210"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="trace-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0" />
          <stop offset="35%" stopColor="var(--color-signal)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* baseline ticks — rhythm, not measurement */}
      {Array.from({ length: 25 }).map((_, i) => (
        <line
          key={i}
          x1={i * 25}
          y1={196}
          x2={i * 25}
          y2={i % 5 === 0 ? 186 : 191}
          stroke="var(--color-line-strong)"
          strokeWidth="1"
        />
      ))}

      <path
        d="M0 178 L40 160 L80 168 L120 124 L160 138 L200 92 L240 106 L280 68 L320 86 L360 58 L400 80 L440 44 L480 66 L520 34 L560 52 L600 24"
        stroke="var(--color-mute)"
        strokeWidth="1"
        transform="translate(0 18)"
      />
      <path
        d="M0 178 L40 160 L80 168 L120 124 L160 138 L200 92 L240 106 L280 68 L320 86 L360 58 L400 80 L440 44 L480 66 L520 34 L560 52 L600 24"
        stroke="url(#trace-fade)"
        strokeWidth="1.5"
      />
      <circle cx="600" cy="24" r="3" fill="var(--color-signal)" />
    </svg>
  );
}

export function Sport() {
  return (
    <Section
      id="sport"
      index="04"
      label="Sport × Technology"
      meta="Direction, not a track record"
      className="border-t border-line"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal as="p" className="label mb-6 text-signal">
            {sport.kicker}
          </Reveal>

          <Reveal
            as="h3"
            delay={80}
            className="text-title font-medium whitespace-pre-line"
          >
            {sport.heading}
          </Reveal>

          <Reveal
            as="p"
            delay={160}
            className="mt-8 max-w-[52ch] text-lead font-light text-ash"
          >
            {sport.intro}
          </Reveal>
        </div>

        <Reveal
          delay={200}
          className="self-end lg:col-span-5 lg:col-start-8"
          y="1.6rem"
        >
          <Trace />
          <p className="label-micro mt-4 text-dust">
            Abstract. No real training data was harmed
          </p>
        </Reveal>
      </div>

      {/* --- the wishlist ---------------------------------------------------- */}
      <ul className="mt-20 grid gap-x-10 sm:grid-cols-2 sm:mt-24 lg:grid-cols-3">
        {concepts.map((concept, i) => (
          <Reveal
            as="li"
            key={concept.index}
            delay={(i % 3) * 70}
            className="border-t border-line py-7"
          >
            <span className="label-micro text-signal">{concept.index}</span>

            <h3 className="mt-4 text-xl font-medium tracking-[-0.025em]">
              {concept.title}
            </h3>

            <p className="mt-2.5 max-w-[38ch] text-sm text-ash">
              {concept.body}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {concept.tags.map((tag) => (
                <span
                  key={tag}
                  className="label-micro border border-line px-2 py-1 text-dust"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal
        delay={100}
        className="mt-12 flex items-start gap-3 border-t border-line pt-6"
      >
        <span aria-hidden="true" className="mt-1.5 block h-1 w-1 bg-signal" />
        <p className="label-micro max-w-[60ch] text-ash">{sport.disclaimer}</p>
      </Reveal>
    </Section>
  );
}
