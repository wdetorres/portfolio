// Every role, newest first. The logo strip on the index and the experience page both read this list.
export type Bullet = { text: string; href?: string };
export type Role = { title: string; type?: string; start: string; end: string; bullets: Bullet[] };
export type Employer = {
  slug: string;
  name: string;
  href: string;
  short: string; // wordmark text when there is no logo file
  logo?: string; // PNG under /public; falls back to the wordmark when the file is missing
  logoMaxHeight?: number;
  logoTreat?: "white" | "invert"; // white: every opaque pixel to white; invert: solid multi-tone mark to light line-art
  location?: string;
  standing?: { line: string; linkLabel: string; href: string }; // what the company is and why it counts; the link covers only what its page says
  acquisition?: { name: string; logo: string; href: string };
  roles: Role[];
};

const nst = "https://stories.thinkingmachin.es/nst-apparel-ai-purchase-order-automation/";
const onePuhunan = "https://stories.thinkingmachin.es/onepuhunan-agentic-ai-training-microfinance/";

const ode = { name: "Ode with Anthropic", logo: "/logos/ode-with-anthropic.png" };

export const employers: Employer[] = [
  {
    ...ode,
    slug: "ode-with-anthropic",
    href: "https://www.ode.com/",
    short: ode.name,
    logoMaxHeight: 20,
    roles: [
      {
        title: "AI Engineer",
        start: "Jan 2027",
        end: "Present",
        bullets: [
          { text: "Building and deploying AI agents with client teams." },
        ],
      },
    ],
  },
  {
    slug: "casper-studios",
    name: "Casper Studios",
    href: "https://casperstudios.com/",
    short: "Casper Studios",
    logo: "/logos/casper-studios.png",
    logoMaxHeight: 20,
    logoTreat: "invert",
    acquisition: {
      ...ode,
      href: "https://www.ode.com/press/ode-with-anthropic-acquires-casper-studios",
    },
    roles: [
      {
        title: "AI Engineer",
        start: "Oct 2026",
        end: "Dec 2026",
        bullets: [
          { text: "Designed and delivered an AI pilot for 30,000 work orders. Built the agent harness to check documents and route exceptions to human reviewers." },
          { text: "Shipped a self-service dashboard in Claude Artifacts so teams could track AI adoption and compare skill usage." },
        ],
      },
    ],
  },
  {
    slug: "thinking-machines",
    name: "Thinking Machines Data Science",
    href: "https://thinkingmachin.es/",
    short: "Thinking Machines",
    logo: "/logos/thinking-machines.png",
    location: "Taguig City, PH",
    standing: {
      line: "An AI and data transformation company across Southeast Asia. OpenAI's first services partner in APAC, now an",
      linkLabel: "Advanced Partner",
      href: "https://openai.com/business/partners/thinking-machines-data-science/",
    },
    roles: [
      {
        title: "Engineering Consultant, Machine Learning Engineer (Generative AI)",
        type: "Full-time",
        start: "Jan 2025",
        end: "Nov 2026",
        bullets: [
          { text: "Worked across 7+ enterprise AI projects, with 2,000+ users in production." },
          { text: "Led delivery of Mr. Bot, a purchase-order assistant for NST Apparel. 350,000 automated workflow events.", href: nst },
          { text: "Built the reusable AI training simulator behind OnePuhunan's Pocket Branch Manager.", href: onePuhunan },
          {
            text: "Owned the Azure infrastructure for an enterprise AI planning assistant, then took over the remaining app work. Coordinated deployment across three client IT teams.",
          },
          {
            text: "Directed an evaluation of four foundation models across six language pairs. Recommended prompts and a glossary over fine-tuning after analyzing 315 errors.",
          },
          { text: "Shipped voice agents and document intelligence to production. Cut LLM token usage by 54% on one system." },
          { text: "Helped build the company's AI SDLC framework." },
        ],
      },
      { title: "Machine Learning Engineer, Generative AI", type: "Contract", start: "Oct 2024", end: "Jan 2025", bullets: [] },
      { title: "Machine Learning Engineer Intern", type: "Internship", start: "Jun 2024", end: "Aug 2024", bullets: [] },
    ],
  },
  {
    slug: "fit-senpai",
    name: "Fit Senpai",
    href: "https://www.fitsenpai.com/",
    short: "Fit Senpai",
    logo: "/logos/fit-senpai.png",
    logoTreat: "white",
    location: "Remote",
    roles: [
      {
        title: "Mobile Developer Intern",
        type: "Internship",
        start: "Aug 2024",
        end: "Oct 2024",
        bullets: [{ text: "Built a cross-platform mobile application with React Native and Next.js, integrated with the OpenAI API." }],
      },
    ],
  },
  {
    slug: "dlrc",
    name: "Diliman Learning Resource Center",
    href: "https://ovcsa.upd.edu.ph/student-services/dlrc/",
    short: "DLRC",
    logo: "/logos/dlrc.png",
    logoTreat: "white",
    location: "Quezon City, PH",
    roles: [
      {
        title: "Software Engineer Intern",
        type: "Internship",
        start: "Jun 2024",
        end: "Jul 2024",
        bullets: [{ text: "Designed the frontend in Figma, then built it in TypeScript and Tailwind CSS." }],
      },
    ],
  },
  {
    slug: "dost-asti",
    name: "DOST Advanced Science and Technology Institute",
    href: "https://asti.dost.gov.ph/",
    short: "DOST-ASTI",
    logo: "/logos/dost-asti.png",
    logoTreat: "invert",
    location: "Quezon City, PH",
    roles: [
      {
        title: "Software Engineer Intern",
        type: "Internship",
        start: "Jul 2023",
        end: "Sep 2023",
        bullets: [
          {
            text: "Developed a Django and PostgreSQL application for visualizing millions of environmental sensor readings, and evaluated technical requirements and security risks.",
          },
        ],
      },
    ],
  },
];

// Current certifications only. The index and the experience page both read this list.
export const certifications = [
  {
    // Expires 2027-12-21.
    name: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    year: "2026",
    href: "https://www.credly.com/badges/854e9471-f3cc-4c21-89d7-eb540d31ba01",
  },
];

export const education = {
  school: "University of the Philippines Diliman",
  href: "https://upd.edu.ph/",
  degree: "BS Computer Science, magna cum laude",
  year: "2025",
  thesis: {
    line: "Transformer architectures and inference efficiency for rice disease classification.",
    href: "https://tuklas.up.edu.ph/Record/UP-8027390931316398454",
  },
};
