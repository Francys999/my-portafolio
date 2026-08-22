import Link from "next/link";
import { projects, realProjects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { fill, pad } from "@/lib/utils";

export function Work({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const w = dict.work;

  return (
    <Section
      id="work"
      index="03"
      title={w.title}
      subtitle={w.subtitle}
      meta={fill(w.counter, {
        shipped: realProjects.length,
        open: w.reserved.length,
      })}
    >
      <Reveal as="p" className="max-w-[52ch] text-ash">
        {w.intro}
      </Reveal>

      {/* --- index header --------------------------------------------------- */}
      <Reveal className="mt-12 hidden grid-cols-12 gap-6 border-b border-line pb-3 sm:grid">
        <span className="label-micro col-span-1 text-dust">
          {w.columns.index}
        </span>
        <span className="label-micro col-span-4 text-dust">
          {w.columns.project}
        </span>
        <span className="label-micro col-span-4 text-dust">
          {w.columns.summary}
        </span>
        <span className="label-micro col-span-2 text-dust">
          {w.columns.type}
        </span>
        <span className="label-micro col-span-1 text-right text-dust">
          {w.columns.year}
        </span>
      </Reveal>

      <ul>
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 60}>
            <Link
              href={`/${locale}/work/${project.slug}`}
              className="group grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6"
            >
              <span className="label-micro col-span-1 text-signal">
                {pad(i + 1)}
              </span>

              <div className="col-span-4">
                <h3 className="font-display text-[clamp(1.3rem,2.6vw,1.9rem)] leading-none font-medium tracking-[-0.04em] text-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-signal">
                  {project.title[locale]}
                </h3>
                {project.template ? (
                  <span className="label-micro mt-2.5 inline-block border border-signal/40 px-1.5 py-1 text-signal">
                    {w.templateBadge}
                  </span>
                ) : null}
              </div>

              <p className="col-span-4 max-w-[44ch] text-sm text-ash">
                {project.summary[locale]}
              </p>

              <span className="label-micro col-span-2 self-center text-dust">
                {w.categories[project.category]}
              </span>

              <span className="label-micro col-span-1 self-center text-right text-dust transition-colors duration-300 group-hover:text-bone">
                {project.year}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {/* --- the designed empty state ---------------------------------------- */}
      <div className="mt-14">
        <Reveal className="mb-5 flex items-center gap-4">
          <span className="label text-bone">{w.reservedLabel}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="label-micro text-dust">
            {fill(w.reservedCount, { n: w.reserved.length })}
          </span>
        </Reveal>

        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {w.reserved.map((slot, i) => (
            <Reveal
              as="li"
              key={slot.category}
              delay={i * 50}
              className="flex min-h-32 flex-col justify-between bg-ink p-5 sm:p-7"
            >
              <span className="label-micro text-dust">
                {pad(projects.length + i + 1)}
              </span>
              <div>
                <p className="font-display text-lg font-medium tracking-[-0.03em] text-ash">
                  {w.categories[slot.category]}
                </p>
                <p className="mt-1.5 text-sm text-dust">{slot.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal
          delay={100}
          className="mt-6 flex items-center gap-3 border-t border-line pt-5"
        >
          <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
          <p className="label-micro text-ash">{w.reservedNote}</p>
        </Reveal>
      </div>

      {/* --- where the work is heading --------------------------------------
          Sport × Technology is not a separate chapter: it is the direction
          this section points in, so it lives at the end of it. */}
      <div className="mt-20 sm:mt-24">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="label text-signal">{w.sport.label}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="label-micro hidden text-dust sm:block">
            {w.sport.note}
          </span>
        </Reveal>

        <Reveal as="h3" delay={60} className="text-title font-medium">
          {w.sport.title}
        </Reveal>

        <ul className="mt-10 grid gap-x-10 sm:grid-cols-3">
          {w.sport.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 70}
              className="border-t border-line py-6"
            >
              <span className="label-micro text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-3 text-lg font-medium tracking-[-0.025em]">
                {item.title}
              </h4>
              <p className="mt-2 max-w-[38ch] text-sm text-ash">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
