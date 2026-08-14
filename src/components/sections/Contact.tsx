import { microcopy, site, socials } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LinkRow } from "@/components/ui/LinkRow";

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      meta={site.availability}
      className="border-t border-line"
    >
      <Reveal as="h3" className="text-display font-semibold">
        <span className="block text-ash">Have an idea?</span>
        <span className="block text-bone">
          Let&apos;s build something
          <span className="text-signal">.</span>
        </span>
      </Reveal>

      <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
        <Reveal delay={100} className="lg:col-span-4">
          <p className="max-w-[38ch] text-lead font-light text-ash">
            Internships, junior roles, a project that needs building, or just
            something you want to make exist — I&apos;d like to hear about it.
          </p>

          <p className="label-micro mt-8 flex items-center gap-2.5 text-ash">
            <span aria-hidden="true" className="block h-1 w-1 bg-signal" />
            {microcopy.status}
          </p>
        </Reveal>

        <Reveal delay={160} className="lg:col-span-7 lg:col-start-6">
          <ul>
            {socials.map((social) => (
              <LinkRow key={social.label} item={social} />
            ))}
          </ul>

          <p className="label-micro mt-8 border-t border-line pt-6 text-dust">
            Links live in <span className="text-ash">src/data/site.ts</span>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
