import { contactLinks, socialLinks } from "@/data/site";
import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;

  return (
    <Section id="contact" index="06" title={c.title} subtitle={c.subtitle}>
      <Reveal as="p" className="text-display font-semibold">
        <span className="block text-ash">{c.headlineTop}</span>
        <span className="block text-bone">
          {c.headlineBottom}
          <span className="text-signal">.</span>
        </span>
      </Reveal>

      <div className="mt-14 grid gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-10">
        <Reveal delay={80} className="lg:col-span-4">
          <p className="max-w-[38ch] text-lead font-light text-ash">{c.lead}</p>
        </Reveal>

        <Reveal delay={140} className="lg:col-span-7 lg:col-start-6">
          <ul>
            {contactLinks.map((link) => {
              const filled = Boolean(link.href && link.value);

              const inner = (
                <>
                  <span
                    className={`font-display text-[clamp(1.2rem,2.2vw,1.7rem)] leading-none font-medium tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      filled
                        ? "text-bone group-hover:translate-x-1.5 group-hover:text-signal"
                        : "text-dust"
                    }`}
                  >
                    {c.labels[link.key]}
                  </span>

                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-line sm:block"
                  />

                  <span className="label-micro hidden text-dust md:block">
                    {c.notes[link.key]}
                  </span>

                  {/* Contact details get their own line on phones, at a size
                      you can actually read and tap. */}
                  <span
                    className={`font-mono text-xs tracking-[0.08em] break-all uppercase sm:text-[0.6875rem] sm:tracking-[0.16em] ${
                      filled ? "text-ash" : "text-signal"
                    }`}
                  >
                    {filled ? link.value : c.emptyLink}
                  </span>
                </>
              );

              const row =
                "group flex flex-col items-start gap-1.5 border-t border-line py-4 sm:flex-row sm:items-center sm:gap-6";

              return filled ? (
                <li key={link.key}>
                  <a href={link.href as string} className={row}>
                    {inner}
                  </a>
                </li>
              ) : (
                <li
                  key={link.key}
                  className={row}
                  aria-label={`${c.labels[link.key]} — ${c.emptyLink}`}
                >
                  {inner}
                </li>
              );
            })}
          </ul>

          {/* --- social, as marks rather than another list of rows --------- */}
          <div className="mt-10">
            <p className="label-micro mb-4 text-dust">{c.socialsLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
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
                      {c.labels[social.key]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
