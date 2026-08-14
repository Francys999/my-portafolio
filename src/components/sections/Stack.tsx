import { stack } from "@/data/stack";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Stack() {
  return (
    <Section
      id="stack"
      index="06"
      label="Stack"
      meta="No progress bars. Nobody is 87% good at CSS"
      className="border-t border-line"
    >
      <Reveal as="h3" className="max-w-[20ch] text-title font-medium">
        What I work with,
        <br />
        grouped by what it&apos;s for.
      </Reveal>

      <ul className="mt-16 sm:mt-20">
        {stack.map((group, i) => (
          <Reveal
            as="li"
            key={group.index}
            delay={i * 60}
            className="grid gap-5 border-t border-line py-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="label-micro text-signal">{group.index}</span>
                <h4 className="font-display text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium tracking-[-0.03em]">
                  {group.title}
                </h4>
              </div>
              <p className="mt-2.5 max-w-[34ch] text-sm text-dust">
                {group.note}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:col-span-7 lg:col-start-6 lg:self-start">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-[0.95rem] text-ash transition-colors duration-300 hover:text-bone"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
