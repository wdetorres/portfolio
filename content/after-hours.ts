// Wilson's own films, newest first. Titles and years are his uploads.
export type Video = { id: string; title: string; year: string };

export const afterHours: { note: string; videos: Video[] } = {
  note: "When I'm not working, I make videos. Cinematography is how I tell a story, and color grading is the part I love most. They're mostly trips. I shoot and cut all of it myself.",
  videos: [
    { id: "H1ZxGhqr24g", title: "Sagada 2.0", year: "2026" },
    { id: "KRr7f29RlJQ", title: "Bangkok", year: "2026" },
    { id: "8jqFzdJyPZc", title: "Iloilo", year: "2026" },
    { id: "rP1CignQrpo", title: "Bali", year: "2026" },
    { id: "a4VDbVfrgDI", title: "Mount Ulap", year: "2026" },
    { id: "QMF7sMh4EC4", title: "Sagada", year: "2025" },
    { id: "rrus8YvxiXk", title: "Manila Esplanade", year: "2025" },
  ],
};
