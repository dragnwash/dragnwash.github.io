import type { SeoPageDefinition } from "@/config/types";

export const romanceGuide: SeoPageDefinition = {
  enabled: true,
  slug: "romance-guide",
  pageType: "guide",
  navLabel: "Romance Guide",
  navVisible: false,
  title: "Drag'n Wash Romance Guide: Ryan, Conrad & Alexander",
  description: "Follow the Drag'n Wash romance routes for Ryan, Conrad, and Alexander. Learn key choices, route guidance, and how romance connects to endings.",
  keywords: ["Drag'n Wash romance", "Drag'n Wash romance guide", "Drag'n Wash Ryan romance", "Drag'n Wash Conrad romance", "Drag'n Wash Alexander romance", "Drag'n Wash romance choices", "Drag'n Wash romance routes"],
  primaryKeyword: "Drag'n Wash romance",
  secondaryKeywords: ["Drag'n Wash romance choices", "Drag'n Wash romance routes"],
  searchIntent: "Compare the three character romance routes, understand choices, and distinguish confirmed progression from unconfirmed lock-ins",
  priority: "P1",
  hero: {
    eyebrow: "Character routes",
    heading: "Drag'n Wash Romance Guide",
    lead: "Compare Ryan, Conrad, and Alexander, understand how customer comfort relates to requests, and plan a character-focused replay without relying on an unverified dialogue checklist.",
  },
  sections: [
    {
      id: "quick-answer",
      heading: "Quick Answer",
      paragraphs: [
        "Drag'n Wash romance discussions usually center on Ryan, Conrad, and Alexander. The official description establishes a dragon wash service, requests that develop as customers become more comfortable, and three endings. It does not publish a romance point system or a complete table of dialogue consequences.",
        "Start with the character whose interactions interest you, follow the requests shown during visits, and distinguish an unfinished cleaning task from a story decision. The route notes below compare what to watch for; character pages cover individual context, while the endings guide handles broader completion planning. No exact answer sequence is confirmed here.",
      ],
    },
    {
      id: "how-romance-works",
      heading: "How Romance Works",
      paragraphs: [
        "The official store description connects customer comfort with new requests during the wash service. That supports paying attention to the current visit and its prompts. It does not establish that every conversation answer awards affection, that cleaning speed changes romance, or that a visible cleaning bar measures relationship progress.",
        "Treat cleaning and relationship interpretation as separate questions. If a wash cannot finish, check the remaining task before assuming you chose an incorrect reply. If a new request appears, read it before continuing unrelated work. These are practical play habits, rather than a guaranteed formula for a particular ending.",
        "In this guide, a route means a character-focused way of planning a playthrough, following the terminology used in player discussions. It is not a claim that the game exposes three selectable campaigns or lets you freely switch partners from a route menu.",
      ],
    },
    {
      id: "ryan-romance",
      heading: "Ryan Romance Route",
      paragraphs: [
        "For a Ryan-focused run, pay attention to his conversations and the requests presented during his visits. Existing character notes describe lively interactions as a player impression, rather than an official personality classification. Choose this focus because you enjoy those interactions, rather than because a guide promises an easier route.",
        "The useful choice is to follow the actual prompt in front of you instead of matching an isolated quote from another build. A complete Ryan answer sequence and a minimum comfort requirement are not confirmed. If you record your choices, include the visit and surrounding dialogue so that a later comparison has context.",
        "A common mistake is treating Ryan's expressive reactions as a numerical approval display. They do not establish a hidden score. For identification, visit context, and the site's existing route notes, continue with the individual character guide.",
      ],
      links: [{ label: "Ryan character and route guide", slug: "characters/ryan" }],
    },
    {
      id: "conrad-romance",
      heading: "Conrad Romance Route",
      paragraphs: [
        "Conrad's main practical distinction in the site's source notes is a request-order issue reported on later visits. The archived source pack records an official Kobold Hotfix addressing a level-eight softlock case. That is troubleshooting history, not evidence of a special romance test or a required wrong-answer penalty.",
        "Read the active request and complete the requested action before jumping ahead. If progress stalls, note what was requested and what you already completed. Avoid repeatedly choosing different replies on the assumption that an interface blockage proves rejection. Check the current build's update information before applying advice about an older bug.",
        "For Drag'n Wash Conrad romance planning, the distinction matters: a technical interruption and an ending condition need different responses. An exact Conrad romance threshold is not confirmed. The character page retains the detailed context and links to the site's recovery guidance.",
      ],
      links: [{ label: "Conrad visit and route notes", slug: "characters/conrad" }],
    },
    {
      id: "alexander-romance",
      heading: "Alexander Romance Route",
      paragraphs: [
        "Alexander is the third character in the site's Ryan, Conrad, and Alexander cast overview. A character-focused replay means following his interactions attentively, rather than importing the choices recommended for another dragon. Similar wash tasks do not establish identical dialogue consequences across the cast.",
        "An exact Alexander trigger, mandatory item, visit number, or lock-in line is not confirmed in the sources used here. Follow the requests the game actually presents; if a guide names a precise branch, check whether it identifies the build and the preceding decisions. A screenshot without that context may describe a different point in play.",
        "Avoid interpreting an ordinary movement or cleaning problem as an Alexander romance requirement. The individual guide provides character orientation and existing interaction notes without turning those observations into a guaranteed ending recipe.",
      ],
      links: [{ label: "Alexander character context", slug: "characters/alexander" }],
    },
    {
      id: "choices-and-lock-ins",
      heading: "Romance Choices and Route Lock-ins",
      paragraphs: [
        "The published description does not supply a lock-in chart. The exact moment a character focus becomes irreversible, whether every reply changes the outcome, and whether a late switch is possible are not confirmed. Do not assume you can redirect a completed playthrough simply by selecting another character's preferred answer.",
        "When comparing choices, separate what you observed from what you inferred. Record the character, current task, dialogue options, chosen response, and immediate result. Change one decision at a time if your available restart or save options allow it. This makes a personal comparison useful without claiming that a single reaction proves an ending rule.",
      ],
    },
    {
      id: "romance-and-endings",
      heading: "Romance and Endings",
      paragraphs: [
        "Official store copy describes three endings, with approximately ninety minutes of content per ending. That is a broad length estimate, not a deadline, speed requirement, or promise that every replay takes the same time. Player route discussions organize around the three named dragons, but the store description does not list a complete character-to-ending decision tree.",
        "Use romance notes to decide which interactions you want to explore. Use the endings guide when you need the site's completion overview and replay planning. Keep any earlier progress available where your build supports it, and do not treat reaching credits as proof that every character interaction has been explored.",
      ],
      links: [{ label: "Endings guide and replay planning", slug: "endings-guide" }],
    },
    {
      id: "practical-checklist",
      heading: "Practical Checklist",
      paragraphs: [
        "Before a replay, identify the character you want to focus on and check your installed build. During visits, finish the active cleaning task, read new requests, and record any decision you want to compare. Before restarting, check which progress or save options your version actually offers; do not overwrite useful progress based on an assumed branching system.",
        "If something stops progressing, write down the visible task and the last action. Compare that situation with troubleshooting information before labeling it a romance failure. After finishing, keep character observations separate from confirmed ending requirements when sharing your notes with other players.",
      ],
    },
    {
      id: "sources",
      heading: "Sources and Review Notes",
      paragraphs: [
        "Reviewed November 3, 2026. The developer's itch.io description was checked for the comfort-and-requests premise, ending count, and approximate length. Character orientation and Conrad's historical bug context follow this site's existing character guides and archived source pack. Player observations are not official route rules; exact dialogue triggers and lock-ins remain unconfirmed.",
      ],
      externalLinks: [{ label: "Developer's game description on itch.io", url: "https://gatordragongames.itch.io/dragnwash", description: "Official premise and ending-length information; the linked store is for adult audiences." }],
    },
  ],
  faq: [
    { question: "Who does this romance guide cover?", answer: "Ryan, Conrad, and Alexander, the three dragons discussed in this site's character and route notes. The guide compares their route context without claiming an official dialogue solution." },
    { question: "Is there a confirmed romance score or lock-in threshold?", answer: "No exact romance score, required percentage, or irreversible dialogue threshold is confirmed in the sources used for this guide. Follow the on-screen requests rather than an assumed numerical target." },
    { question: "Can I switch romance routes after reaching an ending?", answer: "A late route-switching mechanism is not confirmed here. Check the restart and progress options available in your build before relying on a completed playthrough to explore another character." },
  ],
  relatedSlugs: ["characters/ryan", "characters/conrad", "characters/alexander", "endings-guide"],
  lastReviewed: "2026-11-03",
};
