import { influences, musicSocials } from "@/data/site";
import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

/** Hand-set bar heights — a shape, not a rendering of real audio. */
const BARS = [
  14, 26, 18, 44, 32, 58, 40, 72, 52, 88, 64, 100, 78, 92, 60, 74, 46, 62, 34,
  50, 26, 40, 20, 32, 16, 26, 12, 22, 10, 18, 8, 14,
];

function Waveform() {
  return (
    <div
      aria-hidden="true"
      className="flex h-14 items-end gap-[3px] sm:h-20 sm:gap-1"
    >
      {BARS.map((height, i) => (
        <span
          key={i}
          className={`w-full ${i > 9 && i < 15 ? "bg-signal/80" : "bg-bone/20"}`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export function Music({ dict }: { dict: Dictionary }) {
  const m = dict.music;

  return (
    <Section
      id="music"
      index="05"
      title={m.title}
      subtitle={m.subtitle}
      chromatic
    >
      {/* The sentence that keeps this one website instead of two. */}
      <Reveal as="p" className="max-w-[22ch] text-title font-medium text-balance">
        {m.bridge.lead} <span className="text-ash">{m.bridge.leadAccent}</span>{" "}
        {m.bridge.leadEnd}
        <br />
        {m.bridge.tail} <span className="text-signal">{m.bridge.tailAccent}</span>
        {m.bridge.tailEnd}
      </Reveal>

      <Reveal delay={120} className="mt-12">
        <Waveform />
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal
          as="p"
          className="max-w-[54ch] text-lead font-light text-ash lg:col-span-6"
        >
          {m.paragraph}
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="label-micro mb-4 text-dust">{m.genresLabel}</p>
            <ul className="flex flex-wrap gap-1.5">
              {m.genres.map((genre) => (
                <li
                  key={genre}
                  className="label-micro border border-line px-2.5 py-1.5 text-ash"
                >
                  {genre}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="mt-9">
            <p className="label-micro mb-4 text-dust">{m.influencesLabel}</p>
            <p className="text-sm text-ash">{influences.join(" · ")}</p>
          </Reveal>

          <Reveal delay={140} className="mt-9">
            <p className="label-micro mb-4 text-dust">{m.listenLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {musicSocials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-2.5 border border-line px-3.5 py-2.5 transition-colors duration-300 hover:border-line-strong"
                  >
                    <TechIcon
                      id={social.icon}
                      size={18}
                      className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="text-sm text-ash transition-colors duration-300 group-hover:text-bone">
                      {dict.contact.labels[social.key]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
