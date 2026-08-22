import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { techIcons } from "@/data/tech-icons";
import { getDictionary, isLocale, locales, type Locale } from "@/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";
import { pad } from "@/lib/utils";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const project = getProject(slug);
  if (!project) return { title: "404" };

  return {
    title: project.title[locale],
    description: project.summary[locale],
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: { es: `/es/work/${slug}`, en: `/en/work/${slug}` },
    },
    openGraph: {
      title: project.title[locale],
      description: project.summary[locale],
      type: "article",
    },
    // A template must never be indexed as if it were real work.
    robots: project.template ? { index: false, follow: true } : undefined,
  };
}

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
      className="grid gap-3 border-t border-line py-7 sm:grid-cols-12 sm:gap-8"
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
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const project = getProject(slug);
  if (!project) notFound();

  const dict = getDictionary(typedLocale);
  const cs = dict.work.caseStudy;

  const position = projects.findIndex((entry) => entry.slug === slug);
  const next = projects[(position + 1) % projects.length];

  const links = [
    { label: cs.repo, href: project.links.repo },
    { label: cs.demo, href: project.links.demo },
  ];

  return (
    <article className="pt-28 pb-20 sm:pt-36">
      <div className="wrap">
        <Reveal>
          <Link
            href={`/${locale}#work`}
            className="label group inline-flex items-center gap-3 text-ash transition-colors duration-300 hover:text-bone"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
            >
              ←
            </span>
            {cs.back}
          </Link>
        </Reveal>

        {project.template ? (
          <Reveal
            delay={60}
            className="mt-8 flex items-start gap-3 border border-signal/40 p-5"
          >
            <span aria-hidden="true" className="mt-1.5 block h-1 w-1 bg-signal" />
            <p className="label-micro max-w-[62ch] leading-relaxed text-signal">
              {cs.templateWarning}
            </p>
          </Reveal>
        ) : null}

        <header className="mt-10 sm:mt-14">
          <Reveal className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="label-micro text-signal">{pad(position + 1)}</span>
            <span className="label-micro text-dust">
              {dict.work.categories[project.category]}
            </span>
            <span className="label-micro text-dust">{project.year}</span>
          </Reveal>

          <Reveal as="h1" delay={60} className="text-display font-semibold">
            {project.title[typedLocale]}
          </Reveal>

          <Reveal
            as="p"
            delay={120}
            className="mt-6 max-w-[52ch] text-lead font-light text-ash"
          >
            {project.summary[typedLocale]}
          </Reveal>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Chapter
              index="01"
              title={cs.problem}
              body={project.problem[typedLocale]}
              delay={0}
            />
            <Chapter
              index="02"
              title={cs.approach}
              body={project.approach[typedLocale]}
              delay={60}
            />
            <Chapter
              index="03"
              title={cs.role}
              body={project.role[typedLocale]}
              delay={120}
            />
            <Chapter
              index="04"
              title={cs.outcome}
              body={project.outcome[typedLocale]}
              delay={180}
            />
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <p className="label-micro mb-4 text-dust">{cs.builtWith}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 border border-line px-2.5 py-2"
                    >
                      <TechIcon id={tech} size={16} className="shrink-0" />
                      <span className="text-xs text-ash">
                        {techIcons[tech].label}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80} className="mt-9">
                <p className="label-micro mb-1 text-dust">{cs.links}</p>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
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
                            {dict.contact.emptyLink}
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

        {projects.length > 1 ? (
          <Reveal className="mt-20 border-t border-line pt-7">
            <Link
              href={`/${locale}/work/${next.slug}`}
              className="group flex flex-wrap items-baseline gap-x-6 gap-y-2"
            >
              <span className="label-micro text-dust">{cs.next}</span>
              <span className="font-display text-[clamp(1.4rem,3.6vw,2.5rem)] leading-none font-medium tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-signal">
                {next.title[typedLocale]}
              </span>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
