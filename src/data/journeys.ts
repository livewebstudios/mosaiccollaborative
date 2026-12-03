// src/data/journeys.ts
// Source: Mosaic pitch deck (Aug 2026), "A Journey Framework" slides. Copy is verbatim with typos fixed.
// Round 1 revisions (Sep 2026): the "How it works" phases were removed at the client's request
// (they give away the methodology). Each journey page is now Problem, Solution framework, Deliverable.

export type Journey = {
  slug: "clarify" | "build" | "activate" | "reignite" | "adopt";
  // Not displayed anywhere (Roz, Nov 3: numbers imply ranking). Used for tile seeds only.
  number: string;
  name: string;
  /** Round 3 (Roz): Clarify blue, Build burgundy, Activate mustard, Reignite green. Dec 3: Adopt plum (pending Roz). */
  accent: "navy" | "burgundy" | "gold" | "moss" | "plum";
  promise: string;          // one-line tagline used on Home, Services and the journey hero
  ceoQuestion: string;      // from the orientation table
  solutions: string;        // orientation table: solutions (source of solutionLine)
  /** Services journey card line ("What's going on?"), in Roz's pattern (round 2, Oct 2026). */
  solutionLine: string;
  /** true until Roz signs off on a line we built from her pattern. */
  solutionLinePending?: boolean;
  quote: string;            // the italic hero quote on the journey page
  homeBlurb: string;        // rail copy on Home, verbatim from 03_CONTENT/home.html
  symptoms: string[];       // "Sound familiar?" list (the Problem)
  framework: string;        // Solution framework, 2 to 3 sentences
  deliverable: string;
  metaTitle: string;
  metaDescription: string;
};

export const journeys: Journey[] = [
  {
    slug: "clarify",
    number: "01",
    name: "Clarify",
    accent: "navy",
    promise: "Establish strategic direction.",
    ceoQuestion: "What's really going on?",
    solutions: "Discover root causes. Understand reality.",
    solutionLine: "The CEO is asking, \"What's really going on?\" The solution is to discover the root cause.",
    quote: "We know we need change, but we don't know what to do next.",
    homeBlurb: "Understand where you are and what matters most. Discover root causes. Understand reality.",
    symptoms: [
      "Too many priorities compete for our attention.",
      "Managers handle similar challenges in different ways.",
      "Expectations aren't consistent across teams.",
      "We're adopting AI faster than we're adapting how we work.",
      "Employees don't understand how their work connects to our mission.",
      "We're spending a lot of time coordinating without making clear progress.",
      "Growth has outpaced the way we operate."
    ],
    framework:
      "We assess what's happening across your organization, from strategy and leadership to structure, people, and processes. We connect perspectives and build alignment around what matters most. The result is a practical roadmap and the tools to move forward with clarity and confidence.",
    deliverable: "A shared direction.",
    metaTitle: "Clarify: Set Strategic Direction | Mosaic Collaborative",
    metaDescription: "When you know you need change but not what to do next. We build alignment around what matters most and leave you with a practical roadmap."
  },
  {
    slug: "build",
    number: "02",
    name: "Build",
    accent: "burgundy",
    promise: "Develop the capacity to execute.",
    ceoQuestion: "Do we have the right organization for where we're headed?",
    solutions: "Design a coherent system. Create the conditions for success.",
    solutionLine: "The CEO is asking, \"Do we have the right organization for where we're headed?\" The solution is to design and create the conditions for success.",
    quote: "We have the strategy, now we need the people, processes and systems to support it.",
    homeBlurb: "Create the leadership, systems, and capabilities needed for success. Design a coherent system. Create the conditions for success.",
    symptoms: [
      "We're relying on heroic effort instead of reliable systems, and teams aren't working consistently.",
      "We're struggling to find and retain the talent we need, and too much depends on a few key people.",
      "Our structure has changed, but our roles, processes, and ways of working haven't kept pace.",
      "We're promoting strong contributors into management, but they need support to lead people and change.",
      "We've merged or reorganized, but we haven't yet figured out how to work as one team.",
      "Teams are adopting new processes at different rates.",
      "AI is changing the work, and we need to rethink roles, skills, career paths, and processes.",
      "We're not clear enough about who owns what, who makes which decisions, or how we measure success."
    ],
    framework:
      "We assess what you have today against where you want to go, then build what's needed to support sustainable growth: roles and talent, processes, systems, and measures of success. The result is an organization designed to scale with clarity and intention.",
    deliverable: "A stronger foundation.",
    metaTitle: "Build: Develop Capacity to Execute | Mosaic Collaborative",
    metaDescription: "You have the strategy. Now you need the people, processes and systems to support it. We build an organization designed to scale with intention."
  },
  {
    slug: "activate",
    number: "03",
    name: "Activate",
    accent: "gold",
    promise: "Turn plans into action.",
    ceoQuestion: "How do we make it happen?",
    solutions: "Embed new ways of working. Make the change real.",
    // TODO: confirm with Roz. Built from the solutions field in her pattern; needs her sign-off.
    solutionLine: "The CEO is asking, \"How do we make it happen?\" The solution is to embed new ways of working and make the change real.",
    solutionLinePending: true,
    quote: "We have a plan, but we're struggling to execute.",
    homeBlurb: "Consistent execution, accountability, and momentum. Put strategy into action and drive execution. Embed new ways of working. Make the change real.",
    symptoms: [
      "Employees understand the vision, but they aren't changing how they work.",
      "Decisions stall or get revisited repeatedly, slowing progress.",
      "Strategic priorities compete with day-to-day demands.",
      "We're using AI to change how we work, but new practices aren't taking hold.",
      "Key initiatives start strong but lose momentum before they're completed.",
      "Managers need support leading change and helping their teams adopt new ways of working.",
      "We're struggling to turn strategic goals into results we can see and measure."
    ],
    framework:
      "We identify what's standing in the way of change and work with leaders and managers to build alignment, strengthen ownership, and translate strategy into day-to-day practice. The focus is on the people and practices that make change real and sustain it over time.",
    deliverable: "Sustainable traction.",
    metaTitle: "Activate: Turn Plans into Action | Mosaic Collaborative",
    metaDescription: "You have a plan but execution stalls. We work alongside your leaders and managers to turn plans into action and build sustainable traction."
  },
  {
    slug: "reignite",
    number: "04",
    name: "Reignite",
    accent: "moss",
    promise: "Restore trust, engagement, and commitment.",
    ceoQuestion: "How do we strengthen our organization?",
    solutions: "Restore the human side of the organization. Renew trust and connection.",
    // TODO: confirm with Roz. Built from the solutions field in her pattern; needs her sign-off.
    solutionLine: "The CEO is asking, \"How do we strengthen our organization?\" The solution is to restore the human side of the organization and renew trust and connection.",
    solutionLinePending: true,
    quote: "How do we restore trust, engagement, and a shared sense of purpose?",
    homeBlurb: "Trust, cohesion, and organizational health. Restore momentum, engagement, and performance. Renew trust and connection.",
    symptoms: [
      "Cross-functional work breaks down.",
      "People are protecting their roles instead of working towards shared goals.",
      "Trust in leadership has eroded.",
      "People are uncertain about what AI means for their roles, skills, and future.",
      "Change has left leaders feeling disconnected or burned out.",
      "Employee engagement and morale are declining.",
      "People are reacting differently to AI-driven change, and it's affecting trust and collaboration.",
      "High performers are leaving.",
      "People no longer feel connected to the organization's mission or one another."
    ],
    framework:
      "We uncover what's eroding trust and engagement, then reconnect the pieces that shape how people experience work, from leadership and culture to relationships and everyday practices. Together, we create the conditions for people to re-engage, work differently, and thrive.",
    deliverable: "Renewed momentum.",
    metaTitle: "Reignite: Restore Trust & Engagement | Mosaic Collaborative",
    metaDescription: "When trust has eroded and high performers are leaving. We help restore trust, engagement and commitment so your people re-engage and thrive."
  },
  {
    slug: "adopt",
    number: "05",
    name: "Adopt",
    // TODO: confirm with Roz. Dec 3: Jon's pick, pending Roz. One token: --color-plum in global.css, plus accentHex on Services.
    accent: "plum",
    promise: "Reimagine what's possible with AI.",
    ceoQuestion: "How does AI impact how we do what we do?",
    // Not displayed anywhere. Kept so the shape matches the other journeys. Words from Roz's approach paragraph.
    solutions: "Turn AI's potential into business value.",
    // TODO: confirm with Roz. Her card copy has the CEO question only; the other four also carry
    // "The solution is to..." If she sends that sentence, append it here and drop solutionLinePending.
    solutionLine: "The CEO is asking, \"How does AI impact how we do what we do?\"",
    solutionLinePending: true,
    quote: "We see the potential of AI, and we need to reshape our strategies, roles, and ways of working to realize it.",
    // TODO: confirm with Roz. DRAFT, trimmed from her approach paragraph. Shows on the Contact
    // panel and in "Where else we might start" on the other journey pages.
    homeBlurb: "Identify where AI can meaningfully impact the way you do business. Align leaders around a shared approach. Engage employees in shaping new ways of working.",
    symptoms: [
      "Our AI adoption is all over the map.",
      "AI is freeing up employee time, but we haven't figured out how to redirect that capacity.",
      "Our leaders have different perspectives on how and where we should be using AI.",
      "We're introducing AI into existing processes rather than rethinking how work could get done.",
      "Some people are excited about AI, others are worried about what it means for their jobs.",
      "Our managers need support in leading AI efforts while continuing to deliver results.",
      "Our strongest AI users are frustrated and losing confidence in the organization's ability to evolve.",
      "Teams are using AI without agreed-upon expectations, so no one is sure what's okay, what's risky, or what good looks like."
    ],
    // TODO: confirm with Roz. Verbatim, including "where/how". Jon is asking whether she wants "where and how".
    framework:
      "We help you identify where/how AI can meaningfully impact the way you do business, align leaders around a shared approach, and engage employees in shaping new ways of working. Together, we build the capabilities and common practices needed to turn AI's potential into business value.",
    deliverable: "A more nimble, adaptable, knowledge-driven organization.",
    // DRAFT meta (the page is noindexed, so this is for shares and the browser tab).
    metaTitle: "Adopt: Reimagine What's Possible with AI | Mosaic Collaborative",
    metaDescription: "When AI adoption is all over the map. We align leaders around a shared approach and engage employees in shaping new ways of working."
  }
];
