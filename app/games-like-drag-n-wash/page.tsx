import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Faq } from "@/components/site/faq";
import { JsonLd } from "@/components/site/json-ld";
import { RelatedPages } from "@/components/site/related-pages";
import { WikiToc } from "@/components/site/wiki-toc";
import { siteConfig } from "@/config/site";
import { getPageBySlug } from "@/content/registry";

const title = "Games Like Drag'n Wash: Similar Games & Alternatives";
const description = "Find games like Drag'n Wash by cleaning loops, creature themes, character stories and relaxed simulation. Compare the differences using official store sources.";
const heading = "Games Like Drag'n Wash";
const canonical = "https://dragnwash.github.io/games-like-drag-n-wash/";
const sources = [
  { name: "PowerWash Simulator", url: "https://store.steampowered.com/app/1290000/PowerWash_Simulator/" },
  { name: "House Flipper", url: "https://store.steampowered.com/app/613100/House_Flipper/" },
  { name: "Slime Rancher", url: "https://store.steampowered.com/app/433340/Slime_Rancher/" },
  { name: "Angels with Scaly Wings", url: "https://store.steampowered.com/app/571880/Angels_with_Scaly_Wings/" },
  { name: "Coffee Talk", url: "https://store.steampowered.com/app/914800/Coffee_Talk/" },
  { name: "Unpacking", url: "https://store.steampowered.com/app/1135690/Unpacking/" },
  { name: "Eastshade", url: "https://store.steampowered.com/app/715560/Eastshade/" },
];
const faq = [
  { question: "Which game is closest to Drag'n Wash's cleaning gameplay?", answer: "PowerWash Simulator is the first comparison to check if removing dirt with a water tool is your priority. House Flipper is another option if you also want renovation jobs. Neither is presented here as a replacement for the dragon characters or their stories." },
  { question: "Are there similar dragon games with character routes?", answer: "Angels with Scaly Wings combines a dragon setting with character routes and consequential choices. It is a reading-focused visual novel with mature themes, rather than a washing simulator. Review its official content notice before choosing it." },
  { question: "Do I need to finish every ending before trying an alternative?", answer: "No. Choose according to the part you want more of: cleaning, creature care, conversation or exploration. This comparison does not reveal Drag'n Wash's endings or require completion of a particular route." },
  { question: "Are these recommendations based on hands-on reviews?", answer: "These are editorial comparisons of features described on official store pages, not claims that we have played every title. The links let you check each game's description, content notices and current platform requirements yourself." },
];
const sections = [
  { id: "quick-picks", heading: "Quick picks" },
  { id: "how-we-chose", heading: "How we chose" },
  { id: "similar-games", heading: "Games like Drag'n Wash, grouped by experience" },
  { id: "how-to-choose", heading: "How to choose" },
  { id: "faq", heading: "Frequently Asked Questions" },
  { id: "sources", heading: "Sources and references" },
];
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: siteConfig.locale, siteName: siteConfig.siteName, title, description, url: canonical,
    images: [{ url: `https://dragnwash.github.io${siteConfig.assets.openGraph}`, alt: `${siteConfig.siteName} preview` }] },
  twitter: { card: "summary_large_image", title, description, images: [`https://dragnwash.github.io${siteConfig.assets.openGraph}`] },
};
function StoreLink({ index }: { index: number }) {
  return <a href={sources[index].url} target="_blank" rel="nofollow noopener noreferrer">Official Steam page: {sources[index].name} ↗</a>;
}
function Game({ name, children, index }: { name: string; children: ReactNode; index: number }) {
  return <section className="wiki-block"><h4 className="text-lg font-bold text-foreground">{name}</h4>{children}<p><StoreLink index={index} /></p></section>;
}
export default function SimilarGamesPage() {
  const related = ["beginner-guide", "controls-and-tools", "updates"].flatMap((slug) => {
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
        <Breadcrumbs slug="games-like-drag-n-wash" current={heading} />
        <p className="eyebrow">Similar games</p><h1>{heading}</h1>
        <p className="wiki-hero-lead">Games like Drag&apos;n Wash can share its cleaning loop, creature theme, character conversations or relaxed first-person tasks. Start with PowerWash Simulator for washing, Angels with Scaly Wings for dragon stories, or Coffee Talk for serving customers and listening. Drag&apos;n Wash is an adult-only game; this independent comparison stays SFW and uses non-explicit descriptions.</p>
        <p className="wiki-reviewed">Published and sources checked: <time dateTime="2026-10-21">October 21, 2026</time></p>
      </div></section>
      <div className="site-container wiki-page-body">
        <WikiToc items={sections} />
        <article className="wiki-main">
          <section id="quick-picks" className="scroll-mt-24"><h2>Quick picks</h2>
            <ul className="wiki-bullets">
              <li><strong>Washing first:</strong> PowerWash Simulator. Look here when visible cleaning progress matters more than dialogue.</li>
              <li><strong>A broader work loop:</strong> House Flipper. Choose this direction when repairs and decoration also appeal.</li>
              <li><strong>Creatures first:</strong> Slime Rancher for tending slimes; Angels with Scaly Wings for getting to know dragons.</li>
              <li><strong>Customer stories:</strong> Coffee Talk. Its service setting connects practical tasks with conversations.</li>
              <li><strong>Quiet observation:</strong> Unpacking for objects and environmental storytelling; Eastshade for exploration and painting.</li>
            </ul>
            <p>These are different answers to the same search, rather than a ranked list of substitutes. None is claimed to reproduce the whole combination. Each recommendation below names the feature it shares and the tradeoff you would make.</p>
          </section>
          <section id="how-we-chose" className="scroll-mt-24"><h2>How we chose</h2>
            <p>We compared the activities described by developers and publishers on their official store listings. A shared genre label alone is too broad: two simulations can ask you to do entirely different things. Our comparisons focus on what you handle, who you interact with, how the story is delivered and whether moving through a space is central.</p>
            <p>The developer&apos;s Drag&apos;n Wash listing describes a dragon-focused wash service with a casual pace. That provides a starting point, not a reason to assume every creature game plays alike. If you are still deciding what you enjoy about the original, use our <Link href="/gameplay/">gameplay overview</Link> to identify that preference before shopping.</p>
            <p>These are feature-based suggestions, not hands-on verdicts or promises about how relaxed you will feel. We omit exact prices, ratings and completion times because those do not establish a useful match. Store descriptions and content notices should guide your final choice.</p>
          </section>
          <section id="similar-games" className="scroll-mt-24"><h2>Games like Drag&apos;n Wash, grouped by experience</h2>
            <div className="wiki-subsections">
              <section><h3>Cleaning / work-sim loop</h3><div className="wiki-subsections">
                <Game name="PowerWash Simulator" index={0}>
                  <p><strong>Why it is similar:</strong> The official description centers on removing dirt with a pressure washer, completing jobs and gaining equipment. This is the clearest match here for players searching for washing simulator games because they want the act of cleaning to be the main activity.</p>
                  <p><strong>Why it is different:</strong> Its advertised jobs concern places and objects such as patios and vehicles. Choose it for cleaning work rather than the original&apos;s dragon-customer premise. If your favorite part was talking with individual characters, prioritize a narrative pick instead.</p>
                </Game>
                <Game name="House Flipper" index={1}>
                  <p><strong>Why it is similar:</strong> Its store page describes client jobs involving cleaning, painting and installations, alongside buying and renovating property. The useful connection is doing practical work with tools and seeing a space change through your actions.</p>
                  <p><strong>Why it is different:</strong> Renovation and selling houses expand the focus well beyond washing. Consider it when you want a broader project to work on, rather than assuming that a cleaning label means every task uses a sprayer. Property improvement is the attraction here, not creature interaction.</p>
                </Game>
              </div></section>
              <section><h3>Dragon / creature theme</h3><div className="wiki-subsections">
                <Game name="Slime Rancher" index={2}>
                  <p><strong>Why it is similar:</strong> Monomi Park describes a first-person sandbox about collecting slimes, growing crops, gathering resources and exploring. It is a creature-centered alternative if looking after unusual beings appeals more than following individual conversations.</p>
                  <p><strong>Why it is different:</strong> Slimes are not dragons, and ranching is not a wash-service routine. Its store description also mentions risks and challenges, so a colorful setting should not be read as a promise of completely pressure-free play. Pick this for a creature-care and exploration direction.</p>
                </Game>
                <Game name="Angels with Scaly Wings" index={3}>
                  <p><strong>Why it is similar:</strong> The official listing describes a dragon society, character routes and decisions that affect outcomes. Among these Drag&apos;n Wash alternatives, it is the most direct thematic comparison for readers who want dragon personalities and relationship-focused storytelling.</p>
                  <p><strong>Why it is different:</strong> It is a visual novel with a conspiracy story, rather than a hands-on cleaning simulation. It also carries an official mature-content notice. Read that notice before buying; a dragon setting does not establish the same tone or content boundaries as another game.</p>
                </Game>
              </div></section>
              <section><h3>Short narrative sessions / character routes</h3><div className="wiki-subsections">
                <Game name="Coffee Talk" index={4}>
                  <p><strong>Why it is similar:</strong> The developer presents brewing drinks and listening to customers as the central pairing. Its fantasy cast and service setting make it a useful comparison when the appeal is getting to know visitors while performing a practical task.</p>
                  <p><strong>Why it is different:</strong> The store describes story branches shaped by the drinks you serve, not by choosing dialogue responses. This is a conversation-led option, rather than a first-person wash simulation. Use this category to choose a narrative format, not as a guarantee that the whole game is short.</p>
                </Game>
                <Game name="Unpacking" index={5}>
                  <p><strong>Why it is similar:</strong> Its official premise combines placing possessions in a home with learning about a person through their belongings. It offers another way to pair a tangible task with a story, particularly if you like noticing details rather than reading long conversations.</p>
                  <p><strong>Why it is different:</strong> The activity is an object-placement puzzle, not washing or choosing character routes. Treat it as an adjacent recommendation for environmental storytelling. For a route-focused experience, the dragon visual novel above is the closer format to investigate.</p>
                </Game>
              </div></section>
              <section><h3>Relaxed first-person simulation and exploration</h3><div className="wiki-subsections">
                <Game name="Eastshade" index={6}>
                  <p><strong>Why it is similar:</strong> The official page describes exploring as a traveling painter, composing paintings and helping inhabitants through conversations and quests. It suits the search for an unhurried world where observing a place and interacting with its residents matter.</p>
                  <p><strong>Why it is different:</strong> Painting and exploration replace the cleaning job. The developer calls it a peaceful open-world adventure, so this is an adjacent choice rather than a literal work simulator. Prefer it if you want to travel through an environment instead of returning to a service station.</p>
                </Game>
              </div></section>
            </div>
          </section>
          <section id="how-to-choose" className="scroll-mt-24"><h2>How to choose</h2>
            <p>Choose one essential feature and one acceptable difference. For example, you might want a water tool and accept having no dragon customers. Or you might want dragon characters and accept a reading-focused interface. That makes the decision clearer than looking for games similar to Drag&apos;n Wash in every respect.</p>
            <p>If the cast is your main interest, our <Link href="/characters/">character overview</Link> can help you separate that interest from the cleaning loop. If replaying story outcomes matters most, consult the spoiler-aware <Link href="/endings-guide/">endings guide</Link> before deciding whether you want more of the original or a different narrative game.</p>
            <p>Check the official listing for your platform, current requirements, content notices and any separately sold additions. Our <Link href="/download-and-platforms/">download and platform guide</Link> covers the original&apos;s legitimate access options. If you would rather explore its small interactions first, visit the <Link href="/secrets-and-easter-eggs/">secrets and Easter egg checklist</Link>.</p>
          </section>
          <Faq items={faq} />
          <section id="sources" className="scroll-mt-24"><h2>Sources and references</h2>
            <p>Official store descriptions reviewed on October 21, 2026. The comparisons and selection advice are editorial judgments. External links open a new tab; storefronts may show age or regional notices.</p>
            <ul className="wiki-bullets">{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="nofollow noopener noreferrer">{source.name}: official Steam listing ↗</a></li>)}</ul>
            <p><a href="https://gatordragongames.itch.io/dragnwash" target="_blank" rel="nofollow noopener noreferrer">DragN&apos;Wash: developer&apos;s itch.io listing (adult content) ↗</a> — source for the original&apos;s service premise and adult classification; accessed October 21, 2026.</p>
          </section>
        </article>
        <RelatedPages pages={related} />
      </div>
    </main>
  </>;
}
