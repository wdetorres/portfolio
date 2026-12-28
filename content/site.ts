export const site = {
  name: "Wilson De Torres",
  role: "AI Engineer",
  org: "Ode with Anthropic",
  email: "detorres.wilson21@gmail.com",
  domain: "wilsondetorres.com",
  // The poster's title card: the stem holds, the tail rolls under it. The first tail is his LinkedIn line and the one the OG card and the heading's name carry.
  // Exactly three tails; the roll's keyframes are keyed to three in globals.css and scripts/check-content.ts holds that.
  heroStem: "I build AI products",
  heroTail: ["people trust.", "for real problems.", "that work in prod."],
  // The poster's picture: Wilson's own graded still, exported 2026-09-06 (source PNG kept outside the repo; this JPEG is the full 3840px wide at quality 90). `focus` is the object-position that keeps the subject clear of the title on tall crops.
  keyArt: { src: "/key-art/observation-deck.jpg", focus: "52% 38%" },
  about:
    "I work directly with client teams to build and deploy AI agents that solve real business problems.",
  // Aggregate figures from the resume, all from Thinking Machines; its /experience entry carries the attribution. The 350,000 stays on the Mr. Bot card.
  stats: [
    { value: "7+", label: "enterprise AI projects" },
    { value: "2,000+", label: "users in production" },
    { value: "54%", label: "cut in LLM token usage" },
  ],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wilsondetorres/" },
    { label: "GitHub", href: "https://github.com/wdetorres" },
    { label: "YouTube", href: "https://www.youtube.com/@wilson.detorres" },
  ],
  // The site's own credit in the end block, set like the camera credit on a film.
  colophon: "Next.js · TypeScript · Vercel",
  sideProjectsLabel: "Side projects",
  sideProjects: [
    {
      title: "Tayabas City in 3D",
      line: "Fly over Tayabas, Quezon, or drive a tricycle past the basilica.",
      image: "/projects/tayabas.webp",
      alternate: "/projects/tayabas-map.webp",
      href: "https://tayabas.wilsondetorres.com/",
    },
    {
      title: "patalasan",
      line: "Turn inside jokes into trivia. Teams answer on their phones.",
      image: "/projects/patalasan-question.png",
      alternate: "/projects/patalasan-answers.png",
      href: "https://patalasan.wilsondetorres.com/",
    },
    {
      title: "Brain Companion",
      line: "My AI agents share one set of Obsidian notes.",
      image: "/projects/brain-companion.png",
      href: "https://brain.wilsondetorres.com/",
    },
    {
      title: "Resume Roaster PH",
      line: "Paste your resume. Get roasted with zero mercy.",
      image: "/projects/resume-roaster.png",
      href: "https://resume-roaster-ph.vercel.app",
    },
    {
      title: "Rice leaf detection",
      line: "My UP Diliman thesis on classifying rice diseases.",
      image: "/projects/rice-health.png",
      href: "https://rice-leaf-detection.vercel.app",
    },
  ],
};
