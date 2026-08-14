import Link from "next/link";
import { projects, realProjects, reservedSlots } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";

export function Work() {
  const templates = projects.filter((project) => project.template);

  return (
    <Section
      id="work"
      index="03"
      label="Work"
      meta={`${realProjects.length} shipped · ${reservedSlots.length} slots open`}
      className="border-t border-line"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal as="h3" className="text-title font-medium lg:col-span-6">
          Things I&apos;ve built,
          <br />
          and the shape of what&apos;s next.
        </Reveal>

        <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
          <p className="max-w-[46ch] text-ash">
            An index rather than a gallery. Each entry opens into what the
            problem was, what I decided, and what actually came out of it.
          </p>
        </Reveal>
      </div>

      {/* --- index header ---------------------------------------------------- */}
      <Reveal className="mt-16 hidden grid-cols-12 gap-6 border-b border-line pb-3 sm:grid">
        <span className="label-micro col-span-1 text-dust">Idx</span>
        <span className="label-micro col-span-4 text-dust">Project</span>
        <span className="label-micro col-span-4 text-dust">Summary</span>
        <span className="label-micro col-span-2 text-dust">Type</span>
        <span className="label-micro col-span-1 text-right text-dust">Year</span>
      </Reveal>

      {/* --- entries ---------------------------------------------------------- */}
      <ul>
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 60}>
            <Link
              href={`/work/${project.slug}`}
              data-cursor="Open"
              className="group grid gap-2 border-b border-line py-6 transition-colors duration-500 sm:grid-cols-12 sm:gap-6 sm:py-7"
            >
              <span className="label-micro col-span-1 text-signal">
                {pad(i + 1)}
              </span>

              <div className="col-span-4">
                <h3 className="font-display text-[clamp(1.35rem,2.8vw,2rem)] leading-none font-medium tracking-[-0.04em] text-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-signal">
                  {project.title}
                </h3>
                {project.template ? (
                  <span className="label-micro mt-2.5 inline-block border border-signal/40 px-1.5 py-1 text-signal">
                    Template — replace
                  </span>
                ) : null}
              </div>

              <p className="col-span-4 max-w-[44ch] text-sm text-ash">
                {project.summary}
              </p>

              <span className="label-micro col-span-2 self-center text-dust">
                {project.category}
              </span>

              <span className="label-micro col-span-1 self-center text-right text-dust transition-colors duration-300 group-hover:text-bone">
                {project.year}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {/* --- the designed empty state ------------------------------------------ */}
      <div className="mt-16">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="label text-bone">Reserved</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="label-micro text-dust">
            {reservedSlots.length} open
          </span>
        </Reveal>

        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {reservedSlots.map((slot, i) => (
            <Reveal
              as="li"
              key={slot.category}
              delay={i * 60}
              className="flex min-h-40 flex-col justify-between bg-ink p-6 sm:p-8"
            >
              <span className="label-micro text-dust">
                {pad(projects.length + i + 1)}
              </span>
              <div>
                <p className="font-display text-xl font-medium tracking-[-0.03em] text-ash">
                  {slot.category}
                </p>
                <p className="mt-2 text-sm text-dust">{slot.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal
          delay={120}
          className="mt-8 flex items-center gap-3 border-t border-line pt-6"
        >
          <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
          <p className="label-micro text-ash">
            Empty on purpose. Filling these is the roadmap
          </p>
        </Reveal>
      </div>

      {templates.length > 0 ? (
        <p className="label-micro mt-10 text-dust">
          Note for future me: replace the template entries in
          <span className="text-ash"> src/data/projects.ts</span>
        </p>
      ) : null}
    </Section>
  );
}
