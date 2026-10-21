import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Faq } from "@/components/site/faq";
import { JsonLd } from "@/components/site/json-ld";
import { RelatedPages } from "@/components/site/related-pages";
import { WikiToc } from "@/components/site/wiki-toc";
import { siteConfig } from "@/config/site";
import { getPageBySlug } from "@/content/registry";

const title = "Drag'n Wash Secrets & Easter Eggs Guide";
const description = "Check Drag'n Wash secrets, outlet and jukebox leads with clear evidence labels. Separate unverified community reports from normal gameplay and ending claims.";
const heading = "Drag'n Wash Secrets and Easter Eggs";
const canonical = "https://dragnwash.github.io/secrets-and-easter-eggs/";
const discussion = "https://steamcommunity.com/app/4739660/discussions/0/525387040750209112/";
const musicDiscussion = "https://steamcommunity.com/app/4739660/discussions/0/525387040750162615/";
const developer = "https://gatordragongames.itch.io/dragnwash";
const faq = [
  { question: "What does the outlet do in Drag'n Wash?", answer: "The outlet is a community discussion lead awaiting a readable original source and an in-game retest. This guide does not yet confirm a trigger, effect or reward. Check it only through ordinary in-game controls; never copy an electrical interaction in real life." },
  { question: "Does the jukebox unlock a secret ending?", answer: "No link between a jukebox interaction and an ending has been verified for this guide. That does not establish that no such link exists. Keep music-related observations separate from route requirements until a source or repeatable test supports the connection." },
  { question: "Where can I check Drag'n Wash Easter egg reports?", answer: "The Sources section links the Steam discussions titled Easter Eggs and Secrets and Add a TV and Radio. They may require Steam login and adult-content preferences. Their text was not accessible during this review, so they are research leads rather than confirmed instructions." },
];
const sections = [
  { id: "evidence", heading: "Evidence labels" },
  { id: "interactions", heading: "Drag'n Wash secrets: interaction checklist" },
  { id: "testing", heading: "How to check a small interaction" },
  { id: "faq", heading: "Frequently Asked Questions" },
  { id: "sources", heading: "Sources and access limits" },
];
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: siteConfig.locale, siteName: siteConfig.siteName, title, description, url: canonical,
    images: [{ url: `https://dragnwash.github.io${siteConfig.assets.openGraph}`, alt: `${siteConfig.siteName} preview` }] },
  twitter: { card: "summary_large_image", title, description, images: [`https://dragnwash.github.io${siteConfig.assets.openGraph}`] },
};
function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="nofollow noopener noreferrer">{children} ↗</a>;
}
export default function SecretsPage() {
  const related = ["beginner-guide", "characters", "download-and-platforms"].flatMap((slug) => {
    const page = getPageBySlug(slug); return page ? [page] : [];
  });
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dragnwash.github.io/" },
        { "@type": "ListItem", position: 2, name: heading, item: canonical },
      ] },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    ]} />
    <main>
      <section className="hero-surface wiki-hero border-b border-border"><div className="site-container">
        <Breadcrumbs slug="secrets-and-easter-eggs" current={heading} />
        <p className="eyebrow">Spoiler-aware reference</p><h1>{heading}</h1>
        <p className="wiki-hero-lead">Light spoiler warning: this Drag&apos;n Wash secrets checklist names objects players may want to investigate. No secret interaction is independently verified here yet. Outlet and jukebox leads remain community-reported and pending source review; the normal wash-service premise is developer-confirmed. Drag&apos;n Wash is adult-only; this independent page stays SFW.</p>
        <p className="wiki-reviewed">Published and sources checked: <time dateTime="2026-10-21">October 21, 2026</time></p>
      </div></section>
      <div className="site-container wiki-page-body">
        <WikiToc items={sections} />
        <article className="wiki-main">
          <section id="evidence" className="scroll-mt-24"><h2>Evidence labels</h2>
            <p><strong>Verified interaction</strong> would mean a readable first-hand source or a documented in-game reproduction establishes the specific action and result. There are currently no entries in that category on this page.</p>
            <p><strong>Community-reported, pending review</strong> identifies a discussion lead, not official game design. The Steam threads below were located, but their original text required login during this review. Search excerpts are not used to confirm the reported effects.</p>
            <p><strong>Ordinary gameplay</strong> means the game&apos;s advertised service activity, rather than a hidden reward. The developer&apos;s page establishes the dragon wash-service premise. For its practical flow, use the separate <Link href="/gameplay/">gameplay guide</Link>.</p>
          </section>
          <section id="interactions" className="min-w-0 scroll-mt-24"><h2>Drag&apos;n Wash secrets: interaction checklist</h2>
            <p>This is a short evidence checklist, not a complete secret-location guide. A named object is not proof of a hidden route. Results remain open until the original report can be read and the action checked against a known game build.</p>
            <div className="mt-6 overflow-x-auto rounded-theme border border-border" role="region" aria-label="Interaction evidence table, scroll horizontally if needed" tabIndex={0}>
              <table className="w-full border-collapse text-left text-sm">
                <caption className="border-b border-border bg-secondary/60 px-5 py-3 text-left font-bold text-foreground">Interaction evidence as of October 21, 2026</caption>
                <thead className="bg-muted/60 text-foreground"><tr>{["Interaction", "Where / how to test", "Result", "Status / source"].map((column) => <th scope="col" key={column} className="px-5 py-3 font-bold">{column}</th>)}</tr></thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  <tr className="bg-card/45"><th scope="row" className="px-5 py-3">Outlet response</th><td className="px-5 py-3">Exact location and action pending source review. If investigating, use only normal in-game interaction prompts.</td><td className="px-5 py-3">Unverified. No specific effect, reward or progression consequence asserted.</td><td className="px-5 py-3">Community-reported lead, pending review. <Source href={discussion}>Easter Eggs and Secrets — Steam discussion</Source>; original text login-gated.</td></tr>
                  <tr className="bg-card/45"><th scope="row" className="px-5 py-3">Jukebox / music response</th><td className="px-5 py-3">Location and trigger pending confirmation. Compare any in-game audio before and after one ordinary interaction.</td><td className="px-5 py-3">Unverified. No track list, special effect or ending unlock confirmed.</td><td className="px-5 py-3">Community-reported lead, pending review. <Source href={musicDiscussion}>Add a TV and Radio — Steam discussion</Source>; original text login-gated.</td></tr>
                  <tr className="bg-card/45"><th scope="row" className="px-5 py-3">Serving and washing dragon customers</th><td className="px-5 py-3">Follow the game&apos;s regular wash-service activity.</td><td className="px-5 py-3">The developer advertises hands-on service using wash tools. This establishes the premise, not a secret trigger.</td><td className="px-5 py-3">Ordinary gameplay; developer-confirmed premise. <Source href={developer}>Developer&apos;s itch.io page (adult content)</Source>.</td></tr>
                </tbody>
              </table>
            </div>
          </section>
          <section id="testing" className="scroll-mt-24"><h2>How to check a small interaction</h2>
            <p>Record your platform and game build first. Note the object, the current task and the input you used, then observe one action at a time. Distinguish a visible or audible response from a change in the task state. Repeat under the same conditions before treating the response as reliable.</p>
            <p>A sound change alone does not establish a route requirement. A movement effect alone does not establish an intended way out. If an experiment interferes with your current task, stop and return to ordinary play. Our <Link href="/controls-and-tools/">controls and tools reference</Link> covers normal inputs; this checklist does not supply special key combinations.</p>
            <p>To assess whether an observation affects an outcome, compare it with the <Link href="/endings-guide/">ending requirements guide</Link>. To check whether a patch may explain different behavior, consult the <Link href="/updates/">updates reference</Link> and the developer&apos;s announcements. Do not assume an older community observation applies to every build.</p>
            <p><strong>Safe testing:</strong> Keep experiments inside the game. Do not modify files, install unknown programs or download supposed secret unlockers. This page provides no cheat tools. Never imitate an electrical interaction with a real outlet.</p>
            <p>If you would prefer another game to further testing, compare <Link href="/games-like-drag-n-wash/">alternatives by cleaning, creature and story features</Link>.</p>
          </section>
          <Faq items={faq} />
          <section id="sources" className="scroll-mt-24"><h2>Sources and access limits</h2>
            <p>Review date: October 21, 2026. External links open a new tab and may lead to adult-content notices. This list distinguishes a source read from a discussion located for later checking.</p>
            <ul className="wiki-bullets">
              <li><Source href={developer}>Developer&apos;s itch.io listing (adult content)</Source> — accessed and read; used only for the service premise and adult classification.</li>
              <li><Source href={discussion}>Easter Eggs and Secrets — Steam community</Source> — located; original text required login. Outlet details still need verification.</li>
              <li><Source href={musicDiscussion}>Add a TV and Radio — Steam community</Source> — located; original text required login. Jukebox details still need verification.</li>
              <li><Source href="https://steamcommunity.com/app/4739660/allnews/">Official Steam announcements</Source> — access attempted; login required. No patch detail is established from this source in this guide.</li>
            </ul>
            <p>No current ending consequence or complete Easter egg inventory is established by these accessible sources. This page therefore leaves those questions open rather than publishing a definitive sequence.</p>
          </section>
        </article>
        <RelatedPages pages={related} />
      </div>
    </main>
  </>;
}
