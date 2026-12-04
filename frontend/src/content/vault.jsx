"use client"

import GlassFolder from "../components/ui/glass-folder-cards.tsx"

/**
 * Projects + Certificates folders in the portfolio palette:
 *   orange-red #ff4829 · ink #171412 · peach #f8dccb · cream #f6f4f0
 *
 * Every file with an `href` becomes a link once the folder is open, so clicking
 * a project jumps to its section further down the page. Give each project
 * section on your page a matching id (id="gym-vision", id="fraudshield", ...).
 */

// Black + orange, like the REACT + NODE card
const INK_ORANGE = {
  style: "marble",
  colors: ["#171412", "#2a1e1a", "#7a2414", "#ff4829", "#ff7a52", "#f8dccb"],
  scale: 0.7,
  warp: 3,
  angle: -0.5,
  gloss: 0.4,
  veins: 0.4,
}

// Peach + cream, like the SPRING BOOT card
const PEACH = {
  style: "streak",
  colors: ["#f6f4f0", "#f8dccb", "#efc3a8", "#ff9f80", "#f8dccb", "#fbe7da"],
  scale: 0.7,
  warp: 1.6,
  angle: -0.4,
  gloss: 0.2,
  veins: 0,
}

// Orange streaks with an ink shadow
const ORANGE = {
  style: "streak",
  colors: ["#ff4829", "#ff6a47", "#e63a1c", "#171412", "#ff4829", "#ffb199"],
  scale: 0.75,
  warp: 1.8,
  angle: 0.5,
  gloss: 0.25,
  veins: 0,
}

// Edit these: `href` is where the click goes (a section on your page or a full URL)
const PROJECTS = [
  { name: "Gym Vision", meta: "AI · OpenCV", art: INK_ORANGE, href: "#gym-vision" },
  { name: "FraudShield", meta: "Spring Boot · Kafka", art: PEACH, href: "#fraudshield" },
  { name: "AI Resume Builder", meta: "MERN · Gemini", art: ORANGE, href: "#ai-resume-builder" },
]

// Placeholders: replace with your real certificates
const CERTIFICATES = [
  { name: "Certificate One", meta: "Issuer · 2025", art: PEACH, href: "#certificates" },
  { name: "Certificate Two", meta: "Issuer · 2025", href: "#certificates" },
  { name: "Certificate Three", meta: "Issuer · 2026", art: INK_ORANGE, href: "#certificates" },
]

export default function PortfolioFolders() {
  return (
    <section
      id="work"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden px-6 py-20"
      style={{ background: "#f6f4f0", color: "#171412", minHeight: "100svh" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#171412 1.1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative grid grid-cols-1 items-end justify-items-center gap-x-16 gap-y-12 md:grid-cols-2">
        <GlassFolder
          label="Projects"
          meta={PROJECTS.length + " projects"}
          art={INK_ORANGE}
          seed={5}
          action="none"
          files={PROJECTS}
          appearDelay={0}
        />
        <GlassFolder
          label="Certificates"
          meta={CERTIFICATES.length + " certificates"}
          art={PEACH}
          seed={9}
          action="none"
          files={CERTIFICATES}
          appearDelay={140}
        />
      </div>

      <p
        className="relative mt-14 font-mono text-[11px] uppercase"
        style={{ letterSpacing: "0.18em", color: "#77716e" }}
      >
        Hover to lean · Click to open · Pick a file to jump to it
      </p>
    </section>
  )
}
