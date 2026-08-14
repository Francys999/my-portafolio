import { creative } from "@/data/creative";
import { musicLinks } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LinkRow } from "@/components/ui/LinkRow";

/** Hand-set bar heights — a shape, not a rendering of any real audio. */
const BARS = [
  14, 26, 18, 44, 32, 58, 40, 72, 52, 88, 64, 100, 78, 92, 60, 74, 46, 62, 34,
  50, 26, 40, 20, 32, 16, 26, 12, 22, 10, 18, 8, 14,
];

function Waveform() {
  return (
    <div
      aria-hidden="true"
      className="flex h-16 items-end gap-[3px] sm:h-20 sm:gap-1"
    >
      {BARS.map((height, i) => (
        <span
          key={i}
          className={`w-full ${i > 9 && i < 15 ? "bg-signal/70" : "bg-bone/20"}`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export function Creative() {
  return (
    <Section
      id="creative"
      index="05"
      label="Creative"
      meta="One person, different ways to create"
      className="border-t border-line"
    >
      {/* --- the bridge: the sentence that keeps this one website ---------- */}
      <Reveal as="p" className="max-w-[26ch] text-title font-medium text-balance">
        Software is how I <span className="text-ash">build</span> things.
        <br />
        Music is how I <span className="text-signal">say</span> them.
      </Reveal>

      {/* --- the alias --------------------------------------------------------- */}
      <Reveal delay={140} className="mt-16 sm:mt-20">
        <p className="label-micro mb-5 text-dust">{creative.kicker}</p>
        <h3
          className="chromatic font-display text-[clamp(2.1rem,9.5vw,8rem)] leading-[0.85] font-semibold tracking-[-0.05em] text-bone"
          data-text={creative.alias}
        >
          {creative.alias}
        </h3>
      </Reveal>

      <Reveal delay={200} className="mt-8">
        <Waveform />
      </Reveal>

      {/* --- the two halves ---------------------------------------------------- */}
      <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="max-w-[54ch] space-y-6">
            {creative.paragraphs.map((paragraph, i) => (
              <Reveal
                key={i}
                as="p"
                delay={i * 70}
                className="text-lead font-light text-ash"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal
            as="p"
            delay={160}
            className="mt-10 max-w-[54ch] border-l border-signal/40 pl-5 text-ash"
          >
            {creative.bridge}
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="label-micro mb-5 text-dust">What it involves</p>
            <ul className="flex flex-wrap gap-1.5">
              {creative.disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="label-micro border border-line px-2.5 py-1.5 text-ash"
                >
                  {discipline}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="mt-10">
            <p className="label-micro mb-5 text-dust">Influences</p>
            <ul>
              {creative.influences.map((influence) => (
                <li
                  key={influence}
                  className="flex items-center gap-3 border-t border-line py-2.5 text-sm text-ash"
                >
                  <span
                    aria-hidden="true"
                    className="block h-px w-3 bg-signal/60"
                  />
                  {influence}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="mt-10">
            <p className="label-micro mb-1 text-dust">Listen</p>
            <ul>
              {musicLinks.map((link) => (
                <LinkRow key={link.label} item={link} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
