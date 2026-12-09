import Link from "next/link";
import type { ReactNode } from "react";
import type { PageSection } from "@/config/types";
import { routePath } from "@/lib/urls";
import { DataTable } from "./data-table";

export function WikiPageSections({
  sections,
  afterFirstSection,
}: {
  sections: PageSection[];
  afterFirstSection?: ReactNode;
}) {
  return (
    <div className="wiki-page-sections">
      {sections.map((section, index) => (
        <div key={section.id} className="wiki-page-sections-item">
          <section id={section.id} className="scroll-mt-24">
            {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
            <h2>{section.heading}</h2>
            {section.intro ? <p className="section-lead">{section.intro}</p> : null}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.callout ? <p className="wiki-callout" role="note">{section.callout}</p> : null}

            {section.subsections?.length ? (
              <div className="wiki-subsections">
                {section.subsections.map((subsection) => (
                  <article key={subsection.heading} className="wiki-block">
                    <h3>{subsection.heading}</h3>
                    {subsection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {subsection.bullets?.length ? (
                      <ul className="wiki-bullets">
                        {subsection.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    ) : null}
                    {subsection.table ? <DataTable table={subsection.table} /> : null}
                  </article>
                ))}
              </div>
            ) : null}

            {section.steps?.length ? (
              <ol className="wiki-steps">
                {section.steps.map((step, stepIndex) => (
                  <li key={step.heading} className="wiki-step">
                    <span className="wiki-step-index">{stepIndex + 1}</span>
                    <div>
                      <h3>{step.heading}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            {section.table ? <DataTable table={section.table} /> : null}

            {section.links?.length ? (
              <ul className="wiki-link-list">
                {section.links.map((link) => (
                  <li key={`${link.slug}-${link.label}`}>
                    <Link href={routePath(link.slug)}>
                      <strong>{link.label}</strong>
                      {link.description ? <span>{link.description}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.externalLinks?.length ? (
              <ul className="wiki-link-list wiki-source-list">
                {section.externalLinks.map((link) => (
                  <li key={`${link.url}-${link.label}`}>
                    <a href={link.url} rel="noopener noreferrer" target="_blank">
                      <strong>{link.label}</strong>
                      {link.description ? <span>{link.description}</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
          {index === 0 && afterFirstSection ? afterFirstSection : null}
        </div>
      ))}
    </div>
  );
}
