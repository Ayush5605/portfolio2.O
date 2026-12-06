"use client"

import FrostedFolderLookbook from "../components/ui/frosted-folder"

// Colour sets that match the portfolio palette: orange-red, ink, peach, cream
const PALETTE = {
  ink: { base: "#171412", bands: ["#2a1e1a", "#7a2414", "#ff4829", "#ff7a52"], light: false },
  peach: { base: "#f8dccb", bands: ["#f6f4f0", "#efc3a8", "#ff9f80", "#fbe7da"], light: true },
  orange: { base: "#ff4829", bands: ["#ff6a47", "#e63a1c", "#171412", "#ffb199"], light: false },
}

/* Builds a 3:4 marbled poster with text and returns it as a data URI,
   so the sheets need no image files. */
function poster({ tone, seed, kicker, heading, lines }) {
  const p = PALETTE[tone]
  const text = p.light ? "#171412" : "#fff8f3"
  const fade = p.light ? "246,244,240" : "23,20,18"

  const bands = [60, 250, 470, 640]
    .map(
      (y, i) =>
        `<rect x='-250' y='${y}' width='1100' height='${i % 2 ? 150 : 110}' fill='${p.bands[i]}' transform='rotate(${-24 + i * 6} 300 400)'/>`,
    )
    .join("")

  const headingSvg = heading
    .map((h, i) => `<text x='44' y='${515 + i * 53}' font-size='46' font-weight='700' fill='${text}'>${h}</text>`)
    .join("")

  const linesSvg = lines
    .map((l, i) => `<text x='44' y='${632 + i * 36}' font-size='26' fill='${text}' opacity='.9'>${l}</text>`)
    .join("")

  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 800' font-family='Helvetica Neue, Arial, sans-serif'>` +
    `<defs><filter id='w' x='-30%' y='-30%' width='160%' height='160%'>` +
    `<feTurbulence type='fractalNoise' baseFrequency='0.004 0.01' numOctaves='2' seed='${seed}' result='n'/>` +
    `<feDisplacementMap in='SourceGraphic' in2='n' scale='220'/></filter>` +
    `<linearGradient id='f' x1='0' y1='0' x2='0' y2='1'>` +
    `<stop offset='.3' stop-color='rgb(${fade})' stop-opacity='0'/>` +
    `<stop offset='1' stop-color='rgb(${fade})' stop-opacity='.86'/></linearGradient></defs>` +
    `<rect width='600' height='800' fill='${p.base}'/>` +
    `<g filter='url(#w)'>${bands}</g>` +
    `<rect width='600' height='800' fill='url(#f)'/>` +
    `<text x='44' y='452' font-size='22' letter-spacing='5' fill='${text}' opacity='.85'>${kicker.toUpperCase()}</text>` +
    headingSvg +
    linesSvg +
    `</svg>`

  return "data:image/svg+xml;utf8," + encodeURIComponent(svg)
}

// Keep each line under ~35 characters so it fits on the sheet
const SHEETS = [
  {
    image: poster({
      tone: "ink",
      seed: 3,
      kicker: "Dec 2025 – Mar 2026",
      heading: ["Full-Stack", "Developer Intern"],
      lines: [
        "XenoTech Solutions",
        "School ERP built on MERN",
        "Student, attendance and fee modules",
        "Role-based access control",
      ],
    }),
    alt: "Full-Stack Developer Intern at XenoTech Solutions",
    code: "Work",
    title: "Experience",
    detail: "Full-Stack Intern",
  },
  {
    image: poster({
      tone: "peach",
      seed: 8,
      kicker: "2023 – 2027",
      heading: ["Computer", "Engineering"],
      lines: ["Dr. D. Y. Patil Institute", "of Technology, Pimpri", "GPA 8.65 / 10", "DSA · OOP · CN · DBMS"],
    }),
    alt: "Computer Engineering at Dr. D. Y. Patil Institute of Technology",
    code: "2023–27",
    title: "Education",
    detail: "GPA 8.65 / 10",
  },
  {
    image: poster({
      tone: "orange",
      seed: 5,
      kicker: "Web",
      heading: ["Full-Stack", "Development"],
      lines: [
        "MERN · Spring Boot",
        "React · Redux Toolkit · Tailwind",
        "Node · Express · MongoDB",
        "REST APIs · JWT · Supabase",
      ],
    }),
    alt: "Full-stack development skills",
    code: "Web",
    title: "Full-Stack",
    detail: "MERN · Spring Boot",
  },
  {
    image: poster({
      tone: "ink",
      seed: 12,
      kicker: "AI / ML",
      heading: ["Applied", "AI and ML"],
      lines: [
        "Computer Vision · OpenCV",
        "MediaPipe · PyTorch",
        "Hugging Face · LangChain · RAG",
        "Google Gemini API",
      ],
    }),
    alt: "Applied AI and machine learning skills",
    code: "AI / ML",
    title: "Applied AI",
    detail: "CV · DL · RAG",
  },
]

export default function ExperienceFolder() {
  return (
    <section id="about">
    <FrostedFolderLookbook
      title="Ayush Auti"
      subtitle="Experience and skills"
      line="Pune · 2023 – 2027"
      footer="Computer Engineering"
      wordmark="Ayush"
      sheets={SHEETS}
      tint="#ff4829"
      paper="#fffaf5"
      background="#f6f4f0"
      openLabel="Open experience"
      closeLabel="Close"
      height="100svh"
    />
    </section>
  )
}