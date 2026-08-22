import { techGroups, toolsWithoutIcon } from "@/data/tech";
import { techIcons } from "@/data/tech-icons";
import type { Dictionary } from "@/i18n";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

function GroupLabel({ children }: { children: string }) {
  return (
    <Reveal className="mb-5 flex items-center gap-4">
      <span className="label text-bone">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </Reveal>
  );
}

function TextTags({ items }: { items: string[] }) {
  return (
    <Reveal as="ul" className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="border border-line px-3 py-2 text-sm text-ash transition-colors duration-300 hover:border-line-strong hover:text-bone"
        >
          {item}
        </li>
      ))}
    </Reveal>
  );
}

export function Tech({ dict }: { dict: Dictionary }) {
  const t = dict.tech;

  return (
    <Section
      id="tech"
      index="04"
      title={t.title}
      subtitle={t.subtitle}
      meta={t.note}
    >
      {techGroups.map((group, g) => (
        <div key={group.key} className={g > 0 ? "mt-14" : undefined}>
          <GroupLabel>{t.groups[group.key]}</GroupLabel>

          {/* Chips that wrap, rather than a grid: a fixed column count leaves
              half-empty cells at the end of a row, which read as missing
              content. This way the last row just ends. */}
          <Reveal as="ul" className="flex flex-wrap gap-2">
            {group.items.map((id) => (
              <li key={id}>
                <span className="group flex items-center gap-2.5 border border-line px-3.5 py-2.5 transition-colors duration-300 hover:border-line-strong">
                  <TechIcon
                    id={id}
                    size={20}
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-sm text-ash transition-colors duration-300 group-hover:text-bone">
                    {techIcons[id].label}
                  </span>
                </span>
              </li>
            ))}

            {group.key === "tools"
              ? toolsWithoutIcon.map((name) => (
                  // No official mark exists for this one, so it is a plain
                  // chip rather than an empty icon slot.
                  <li key={name}>
                    <span className="flex items-center border border-line px-3.5 py-2.5 text-sm text-ash">
                      {name}
                    </span>
                  </li>
                ))
              : null}
          </Reveal>
        </div>
      ))}

      <div className="mt-14">
        <GroupLabel>{t.groups.ai}</GroupLabel>
        <TextTags items={t.aiItems} />
      </div>

      <div className="mt-14">
        <GroupLabel>{t.groups.creative}</GroupLabel>
        <TextTags items={t.creativeItems} />
      </div>
    </Section>
  );
}
