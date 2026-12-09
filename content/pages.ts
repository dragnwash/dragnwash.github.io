import type { SeoPageDefinition } from "@/config/types";
import { expansionPages } from "./expansion-pages";
import rawPages from "./generated/pages.json";

// Add only permitted contextual links; keep generated content and all existing text intact.
type ContextualLinks = { section: string; links: { label: string; slug: string; description?: string }[] };
const contextualLinks: Record<string, ContextualLinks | ContextualLinks[]> = {
  mods: [
    { section: "common-mod-types", links: [
      { label: "Post-ending Endless Mod guide", slug: "drag-n-wash-endless-mod" },
      { label: "Extras customization guide", slug: "dragon-wash-extras-mod" },
      { label: "Translation mod setup guide", slug: "drag-n-wash-localization-mod", description: "Want the game in another language? This guide covers the community localization mod, its languages and safe installation." },
    ] },
    { section: "before-installing", links: [
      { label: "Where to find and back up your saves", slug: "drag-n-wash-save-location", description: "Locate the save folder and make a dated copy before you install or remove a mod." },
    ] },
  ],
  "controls-and-tools": { section: "wash-tool-loop", links: [{ label: "Using the mount during prompted visits", slug: "drag-n-wash-mount-guide" }] },
  "drag-n-wash-steam-workshop": { section: "mods-now", links: [
    { label: "Language mod install walkthrough", slug: "drag-n-wash-localization-mod", description: "The community translation mod is installed from GitHub Releases today, not through Workshop." },
  ] },
};

export const corePages = [...(rawPages as SeoPageDefinition[]), ...expansionPages].map((page) => {
  const entry = contextualLinks[page.slug];
  if (!entry) return page;
  const additions = Array.isArray(entry) ? entry : [entry];
  return { ...page, sections: page.sections.map((section) => {
    const extra = additions.filter((addition) => (addition.section || page.sections[0].id) === section.id).flatMap((addition) => addition.links);
    return extra.length ? { ...section, links: [...(section.links ?? []), ...extra] } : section;
  }) };
});
