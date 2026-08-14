import {
  contrast,
  intro,
  principles,
  stages,
  thesis,
} from "@/data/vibecoding";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Vibecoding() {
  return (
    <Section
      id="vibecoding"
      index="02"
      label="Vibecoding"
      meta="How the work actually happens"
      className="border-t border-line"
    >
      {/* --- thesis --------------------------------------------------------- */}
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal as="blockquote" className="lg:col-span-8">
          <p className="text-[clamp(1.75rem,4.4vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.04em] text-balance">
            <span className="text-bone">{thesis.correction}</span>{" "}
            <span className="text-ash">{thesis.claim}</span>
          </p>
        </Reveal>

        <Reveal delay={140} className="lg:col-span-3 lg:col-start-10">
          <p className="border-l border-signal/40 pl-5 text-sm leading-relaxed font-light text-ash">
            {intro}
          </p>
        </Reveal>
      </div>

      {/* --- the loop ------------------------------------------------------- */}
      <div className="mt-20 sm:mt-28">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="label text-bone">The loop</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="label-micro text-dust">Not a ladder</span>
        </Reveal>

        <ol>
          {stages.map((stage, i) => (
            <Reveal
              as="li"
              key={stage.index}
              delay={i * 60}
              className="group grid gap-2 border-t border-line py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
            >
              <div className="flex items-baseline gap-4 sm:col-span-4">
                <span className="label-micro text-signal">{stage.index}</span>
                <h3 className="font-display text-[clamp(1.4rem,3.2vw,2.4rem)] leading-none font-medium tracking-[-0.04em] uppercase transition-colors duration-300 group-hover:text-signal">
                  {stage.title}
                </h3>
              </div>

              <p className="max-w-[52ch] text-ash sm:col-span-6 sm:col-start-5">
                {stage.body}
              </p>

              <span className="label-micro text-dust sm:col-span-2 sm:self-center sm:text-right">
                {stage.note}
              </span>
            </Reveal>
          ))}
        </ol>

        {/* The line that turns the list into a cycle. */}
        <Reveal className="flex items-center gap-4 border-t border-line py-6">
          <span aria-hidden="true" className="text-signal">
            ↺
          </span>
          <span className="label text-signal">Iterate</span>
          <span aria-hidden="true" className="h-px flex-1 bg-signal/25" />
          <span className="label-micro text-dust">
            Back to 02 — nothing is ever finished
          </span>
        </Reveal>
      </div>

      {/* --- the correction ------------------------------------------------- */}
      <div className="mt-20 grid gap-px border border-line bg-line sm:mt-28 sm:grid-cols-2">
        <Reveal className="bg-ink p-7 sm:p-10">
          <p className="label-micro mb-7 text-dust">{contrast.before.label}</p>
          <ul className="space-y-3.5">
            {contrast.before.lines.map((line) => (
              <li
                key={line}
                className="text-lead font-light text-ash line-through decoration-dust"
              >
                {line}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="bg-ink p-7 sm:p-10">
          <p className="label-micro mb-7 text-signal">{contrast.after.label}</p>
          <ul className="space-y-3.5">
            {contrast.after.lines.map((line) => (
              <li key={line} className="flex gap-3 text-lead font-light text-bone">
                <span aria-hidden="true" className="text-signal">
                  →
                </span>
                {line}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* --- principles ------------------------------------------------------ */}
      <div className="mt-20 sm:mt-28">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="label text-bone">Principles</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </Reveal>

        <ul>
          {principles.map((principle, i) => (
            <Reveal
              as="li"
              key={principle.n}
              delay={i * 50}
              className="grid gap-1.5 border-t border-line py-5 sm:grid-cols-12 sm:gap-6"
            >
              <span className="label-micro text-dust sm:col-span-1">
                {principle.n}
              </span>
              <h3 className="text-lg font-medium tracking-[-0.02em] sm:col-span-4">
                {principle.title}
              </h3>
              <p className="max-w-[56ch] text-ash sm:col-span-7">
                {principle.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
