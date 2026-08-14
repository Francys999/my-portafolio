import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
    // A template entry must never be indexed as if it were real work.
    robots: project.template ? { index: false, follow: true } : undefined,
  };
}

/** The three questions a case study has to answer, in order. */
function Chapter({
  index,
  title,
  body,
  delay,
}: {
  index: string;
  title: string;
  body: string;
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="grid gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-8"
    >
      <div className="flex items-baseline gap-3 sm:col-span-3">
        <span className="label-micro text-signal">{index}</span>
        <h2 className="label text-bone">{title}</h2>
      </div>
      <p className="max-w-[62ch] text-lead font-light text-ash sm:col-span-9">
        {body}
      </p>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const position = projects.findIndex((entry) => entry.slug === slug);
  const next = projects[(position + 1) % projects.length];

  const links = [
    { label: "Repository", href: project.links.repo },
    { label: "Live demo", href: project.links.demo },
  ];

  return (
    <article className="pt-32 pb-24 sm:pt-40">
      <div className="wrap">
        <Reveal>
          <Link
            href="/#work"
            className="label group inline-flex items-center gap-3 text-ash transition-colors duration-300 hover:text-bone"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
            >
              ←
            </span>
            Work
          </Link>
        </Reveal>

        {project.template ? (
          <Reveal
            delay={60}
            className="mt-10 flex items-start gap-3 border border-signal/40 p-5"
          >
            <span aria-hidden="true" className="mt-1.5 block h-1 w-1 bg-signal" />
            <p className="label-micro max-w-[62ch] leading-relaxed text-signal">
              Template entry. This is the case-study layout with placeholder
              copy, not a real project — replace it in src/data/projects.ts
            </p>
          </Reveal>
        ) : null}

        {/* --- title block ------------------------------------------------- */}
        <header className="mt-12 sm:mt-16">
          <Reveal className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="label-micro text-signal">{pad(position + 1)}</span>
            <span className="label-micro text-dust">{project.category}</span>
            <span className="label-micro text-dust">{project.year}</span>
          </Reveal>

          <Reveal as="h1" delay={60} className="text-display font-semibold">
            {project.title}
          </Reveal>

          <Reveal
            as="p"
            delay={120}
            className="mt-8 max-w-[52ch] text-lead font-light text-ash"
          >
            {project.summary}
          </Reveal>
        </header>

        {/* --- body -------------------------------------------------------- */}
        <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Chapter
              index="01"
              title="Problem"
              body={project.problem}
              delay={0}
            />
            <Chapter
              index="02"
              title="Approach"
              body={project.approach}
              delay={60}
            />
            <Chapter index="03" title="Role" body={project.role} delay={120} />
            <Chapter
              index="04"
              title="Outcome"
              body={project.outcome}
              delay={180}
            />
          </div>

          {/* --- sidebar --------------------------------------------------- */}
          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="label-micro mb-4 text-dust">Built with</p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="label-micro border border-line px-2 py-1 text-ash"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80} className="mt-10">
                <p className="label-micro mb-1 text-dust">Links</p>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          data-cursor="Open"
                          className="group flex items-center gap-3 border-t border-line py-3.5"
                        >
                          <span className="text-sm text-bone transition-colors duration-300 group-hover:text-signal">
                            {link.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-auto text-dust transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                          >
                            ↗
                          </span>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 border-t border-line py-3.5">
                          <span className="text-sm text-dust">{link.label}</span>
                          <span className="label-micro ml-auto text-signal">
                            [ add link ]
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>

        {/* --- next -------------------------------------------------------- */}
        {projects.length > 1 ? (
          <Reveal className="mt-24 border-t border-line pt-8">
            <Link
              href={`/work/${next.slug}`}
              data-cursor="Open"
              className="group flex flex-wrap items-baseline gap-x-6 gap-y-2"
            >
              <span className="label-micro text-dust">Next</span>
              <span className="font-display text-[clamp(1.5rem,4vw,2.75rem)] leading-none font-medium tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-signal">
                {next.title}
              </span>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
