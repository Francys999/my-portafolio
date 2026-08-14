import { about } from "@/data/about";
import { microcopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <Section id="about" index="01" label="About" meta="A person, not a stack">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* --- statement + spec sheet --------------------------------------- */}
        <div className="lg:col-span-5">
          <Reveal as="h3" className="text-title font-medium whitespace-pre-line">
            {about.heading}
          </Reveal>

          <Reveal delay={120} className="mt-10 lg:mt-14">
            <dl>
              {about.facts.map((fact) => (
                <div
                  key={fact.key}
                  className="flex items-baseline gap-4 border-t border-line py-3"
                >
                  <dt className="label-micro w-24 shrink-0 text-dust">
                    {fact.key}
                  </dt>
                  <dd className="text-sm text-ash sm:text-base">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* --- the prose ---------------------------------------------------- */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="max-w-[58ch] space-y-6 sm:space-y-7">
            {about.paragraphs.map((paragraph, i) => (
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
            delay={200}
            className="mt-10 flex items-center gap-3 border-t border-line pt-6"
          >
            <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
            <span className="label-micro text-ash">{microcopy.ongoing}</span>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
