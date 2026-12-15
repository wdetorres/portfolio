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
  acquisition?: { name: string; logo: string; href: string; transition: string };
  roles: Role[];
};

const nst = "https://stories.thinkingmachin.es/nst-apparel-ai-purchase-order-automation/";
const onePuhunan = "https://stories.thinkingmachin.es/onepuhunan-agentic-ai-training-microfinance/";

export const employers: Employer[] = [
  {
    slug: "casper-studios",
    name: "Casper Studios",
    href: "https://casperstudios.com/",
    short: "Casper Studios",
    logo: "/logos/casper-studios.png",
    logoMaxHeight: 20,
    logoTreat: "invert",
    acquisition: {
      name: "Ode with Anthropic",
      logo: "/logos/ode-with-anthropic.png",
      href: "https://www.ode.com/press/ode-with-anthropic-acquires-casper-studios",
      transition: "Casper and Ode operate separately ahead of their planned January 2027 merger as Ode with Anthropic.",
    },
    roles: [
      {
        title: "AI Engineer",
        start: "Oct 2026",
        end: "Present",
        bullets: [
          { text: "I work directly with client teams to build harness and deploy AI agents to solve business problems" },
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
    roles: [
      {
        title: "Engineering Consultant, Machine Learning Engineer (Generative AI)",
        type: "Full-time",
        start: "Jan 2025",
        end: "Nov 2026",
        bullets: [
          {
            text: "Led delivery of Mr. Bot, a purchase-order assistant for NST Apparel that reads email threads, follows up with suppliers, pulls the documents, and flags only exceptions. 350,000 automated workflow events.",
            href: nst,
          },
          {
            text: "Built the reusable AI training simulator behind OnePuhunan's Pocket Branch Manager: roleplay personas that push back, a feedback agent, and a knowledge assistant.",
            href: onePuhunan,
          },
          {
            text: "Owned the Azure infrastructure for an enterprise AI planning assistant, then took over the remaining Next.js and Python application work. Coordinated deployment across three client IT teams and documented the infrastructure, release process, and database for handover.",
          },
          {
            text: "Directed an evaluation of four foundation models across six language pairs. Analyzed 315 errors and a 681-sample LoRA experiment to recommend a lower-risk prompt-and-glossary architecture over fine-tuning.",
          },
          {
            text: "Shipped production AI systems across automation, workforce training, voice, enterprise planning, and document intelligence. Validated them with real users and operational data: ₱1.8M in projected annual savings and a 54% cut in LLM token usage.",
          },
          {
            text: "Translated ambiguous client requirements into scoped AI builds, architecture options, TCO estimates, phased delivery plans, and risk tradeoffs. Handled technical and cost discussions with client engineering and executive stakeholders.",
          },
          { text: "Helped build the company's AI SDLC framework and AI-native engineering workflows." },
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
