import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <Section id="about" index="01" title={about.title} subtitle={about.subtitle}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          {about.paragraphs.map((paragraph, i) => (
            <Reveal
              key={i}
              as="p"
              delay={i * 80}
              className="max-w-[58ch] text-lead font-light text-ash"
            >
              {paragraph}
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
          <dl>
            {about.facts.map((fact) => (
              <div
                key={fact.key}
                className="border-t border-line py-3.5 first:border-t-0 first:pt-0"
              >
                <dt className="label-micro text-dust">{fact.key}</dt>
                <dd className="mt-1.5 text-sm text-bone">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
