import type { SeoPageDefinition } from "@/config/types";
import { expansionPages } from "./expansion-pages";
import rawPages from "./generated/pages.json";

// Add only permitted contextual links; keep generated content and all existing text intact.
const contextualLinks: Record<string, { section: string; links: { label: string; slug: string }[] }> = {
  mods: { section: "common-mod-types", links: [
    { label: "Post-ending Endless Mod guide", slug: "drag-n-wash-endless-mod" },
    { label: "Extras customization guide", slug: "dragon-wash-extras-mod" },
  ] },
  "controls-and-tools": { section: "wash-tool-loop", links: [{ label: "Using the mount during prompted visits", slug: "drag-n-wash-mount-guide" }] },
};

export const corePages = [...(rawPages as SeoPageDefinition[]), ...expansionPages].map((page) => {
  const addition = contextualLinks[page.slug];
  if (!addition) return page;
  const target = addition.section || page.sections[0].id;
  return { ...page, sections: page.sections.map((section) => section.id === target
    ? { ...section, links: [...(section.links ?? []), ...addition.links] }
    : section) };
});
