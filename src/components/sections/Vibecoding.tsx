import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Vibecoding({ dict }: { dict: Dictionary }) {
  const v = dict.vibecoding;

  return (
    <Section id="vibecoding" index="02" title={v.title} subtitle={v.subtitle}>
      {/* --- the one idea the section exists to deliver -------------------- */}
      <Reveal as="blockquote" className="max-w-[24ch] sm:max-w-[30ch]">
        <p className="text-[clamp(1.6rem,4vw,3rem)] leading-[1.08] font-medium tracking-[-0.04em] text-balance">
          <span className="text-bone">{v.thesis.correction}</span>{" "}
          <span className="text-ash">{v.thesis.claim}</span>
        </p>
      </Reveal>

      {/* --- the loop ------------------------------------------------------ */}
      <div className="mt-16 sm:mt-20">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="label text-bone">{v.loopLabel}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="label-micro text-dust">{v.loopNote}</span>
        </Reveal>

        <ol>
          {v.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.index}
              delay={i * 50}
              className="group grid gap-1.5 border-t border-line py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <div className="flex items-baseline gap-4 sm:col-span-4">
                <span className="label-micro text-signal">{step.index}</span>
                <h3 className="font-display text-[clamp(1.25rem,2.6vw,1.9rem)] leading-none font-medium tracking-[-0.04em] uppercase transition-colors duration-300 group-hover:text-signal">
                  {step.title}
                </h3>
              </div>
              <p className="max-w-[48ch] text-ash sm:col-span-8">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="flex items-center gap-4 border-t border-line py-5">
          <span aria-hidden="true" className="text-signal">
            ↺
          </span>
          <span className="label text-signal">{v.iterate}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-signal/25" />
          <span className="label-micro hidden text-dust sm:block">
            {v.iterateNote}
          </span>
        </Reveal>
      </div>

      {/* --- the correction ------------------------------------------------ */}
      <div className="mt-16 grid gap-px border border-line bg-line sm:mt-20 sm:grid-cols-2">
        <Reveal className="bg-ink p-6 sm:p-9">
          <p className="label-micro mb-6 text-dust">
            {v.contrast.beforeLabel}
          </p>
          <ul className="space-y-3">
            {v.contrast.before.map((line) => (
              <li
                key={line}
                className="text-ash line-through decoration-dust sm:text-lead"
              >
                {line}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="bg-ink p-6 sm:p-9">
          <p className="label-micro mb-6 text-signal">
            {v.contrast.afterLabel}
          </p>
          <ul className="space-y-3">
            {v.contrast.after.map((line) => (
              <li key={line} className="flex gap-3 text-bone sm:text-lead">
                <span aria-hidden="true" className="text-signal">
                  →
                </span>
                {line}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
