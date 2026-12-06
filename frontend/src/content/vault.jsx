"use client"

import { useEffect, useState } from "react"
import GlassFolder from "../components/ui/glass-folder-cards.tsx"
import hackathonWinner from "../assets/certificates/hackathon-winner.png"
import aiMl from "../assets/certificates/ai-ml.png"
import mern from "../assets/certificates/mern.png"

const INK_ORANGE = {
  style: "marble",
  colors: ["#171412", "#2a1e1a", "#7a2414", "#ff4829", "#ff7a52", "#f8dccb"],
  scale: 0.7, warp: 3, angle: -0.5, gloss: 0.4, veins: 0.4,
}
const PEACH = {
  style: "streak",
  colors: ["#f6f4f0", "#f8dccb", "#efc3a8", "#ff9f80", "#f8dccb", "#fbe7da"],
  scale: 0.7, warp: 1.6, angle: -0.4, gloss: 0.2, veins: 0,
}
const ORANGE = {
  style: "streak",
  colors: ["#ff4829", "#ff6a47", "#e63a1c", "#171412", "#ff4829", "#ffb199"],
  scale: 0.75, warp: 1.8, angle: 0.5, gloss: 0.25, veins: 0,
}

const PROJECTS = [
  { name: "Gym Vision", meta: "AI · OpenCV", art: INK_ORANGE, href: "#gym-vision" },
  { name: "FraudShield", meta: "Spring Boot · Kafka", art: PEACH, href: "#fraudshield" },
  { name: "AI Resume Builder", meta: "MERN · Gemini", art: ORANGE, href: "#ai-resume-builder" },
]

const CERTIFICATES = [
  { name: "Hackathon Winner", meta: "Issuer · 2025", art: PEACH, href: "#hackathon-winner" },
  { name: "AI/ML", meta: "Issuer · 2025", href: "#ai-ml" },
  { name: "MERN", meta: "Issuer · 2026", art: INK_ORANGE, href: "#mern" },
]

// Project details. The key must match the id in the href above.
const DETAILS = {
  "gym-vision": {
    title: "Gym Vision",
    stack: ["Python", "OpenCV", "MediaPipe", "Streamlit", "SQLite"],
    description:
      "A real-time AI fitness coach that uses your webcam and MediaPipe pose estimation to detect 5 exercises, with about 100ms latency and 95% form-detection accuracy. It tracks reps, analyses joint angles to check your form, and gives live text and audio feedback. Built as a modular pipeline with a service-oriented backend, SQLite for session storage, and a Streamlit app with a Netlify landing page.",
    github: "https://github.com/Ayush5605/AI-REALTIME-GYM-TRAINER",
    live: "https://spectacular-elf-fd9871.netlify.app/",
    header: "linear-gradient(135deg,#171412,#7a2414 55%,#ff4829)",
  },
  fraudshield: {
    title: "FraudShield",
    stack: ["Spring Boot", "Kafka", "Redis", "Microservices", "SAGA", "Docker"],
    description:
      "An event-driven banking platform made of 6 Spring Boot microservices (API Gateway, Account, Transaction, Payment, Fraud Detection and Notification). Transactions stream through Apache Kafka, so suspicious activity is flagged asynchronously and the user is alerted straight away. The SAGA pattern keeps distributed transactions consistent, Redis caching reduces database load, and Docker Compose runs the whole system with one command.",
    github: "https://github.com/Ayush5605/fraudshield",
    live: "",
    header: "linear-gradient(135deg,#f6f4f0,#f8dccb 45%,#ff9f80)",
  },
  "ai-resume-builder": {
    title: "AI Resume Builder",
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Gemini API"],
    description:
      "A full-stack resume builder with JWT authentication, multiple templates, and public resumes you can share by link. The Google Gemini API writes professional summaries and improves work-experience descriptions, which saves users a lot of writing. It has REST APIs for resume CRUD and image uploads via ImageKit, and is deployed on Vercel, Render and MongoDB Atlas.",
    github: "https://github.com/Ayush5605/AI-RESUME-BUILDER",
    live: "https://ai-resume-builder-flame-zeta.vercel.app",
    header: "linear-gradient(135deg,#ff4829,#e63a1c 50%,#171412)",
  },
}

// Certificate details. Put the image or PDF files in the /public/certificates folder.
const CERT_DETAILS = {
  "hackathon-winner": {
    title: "Hackathon Winner",
    issuer: "Issuer name",
    date: "2025",
    file: hackathonWinner,
    verify: "", // optional link to verify the certificate
  },
  "ai-ml": {
    title: "AI/ML",
    issuer: "Issuer name",
    date: "2025",
    file: aiMl,
    verify: "",
  },
  mern: {
    title: "MERN",
    issuer: "Issuer name",
    date: "2026",
    file: mern,
    verify: "",
  },
}

// Shared lock: closes on Escape and stops the page behind from scrolling
function useModalBehaviour(onClose) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])
}

const BACKDROP = {
  background: "rgba(23,20,18,0.45)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
}

function ProjectModal({ project, onClose }) {
  useModalBehaviour(onClose)

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={BACKDROP}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
        style={{ background: "#f6f4f0", color: "#171412" }}
      >
        <button
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-lg"
          style={{ background: "rgba(255,255,255,0.85)", color: "#171412" }}
        >
          ✕
        </button>

        <div className="h-40 w-full" style={{ background: project.header }} />

        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-semibold">{project.title}</h3>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="rounded-full px-3 py-1 text-xs" style={{ background: "#f8dccb" }}>
                {s}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm leading-relaxed" style={{ color: "#4a4440" }}>
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                 className="rounded-full px-5 py-2 text-sm font-medium text-white"
                 style={{ background: "#ff4829" }}>
                View code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                 className="rounded-full px-5 py-2 text-sm font-medium"
                 style={{ background: "#171412", color: "#f6f4f0" }}>
                Live demo
              </a>
            )}
            <button onClick={onClose} className="rounded-full px-5 py-2 text-sm font-medium"
                    style={{ background: "#f8dccb" }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CertificateModal({ cert, onClose }) {
  useModalBehaviour(onClose)

  const isPdf = cert.file.toLowerCase().endsWith(".pdf")

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={BACKDROP}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={cert.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
        style={{ background: "#f6f4f0", color: "#171412" }}
      >
        <button
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-lg"
          style={{ background: "rgba(255,255,255,0.9)", color: "#171412" }}
        >
          ✕
        </button>

        <div
          className="flex items-center justify-center p-4 pt-14 sm:p-6 sm:pt-14"
          style={{ background: "#f8dccb" }}
        >
          {isPdf ? (
            <iframe src={cert.file} title={cert.title} className="h-[60vh] w-full rounded-lg bg-white" />
          ) : (
            <img
              src={cert.file}
              alt={"Certificate: " + cert.title}
              className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:px-8">
          <div>
            <h3 className="text-lg font-semibold">{cert.title}</h3>
            <p className="text-sm" style={{ color: "#77716e" }}>
              {cert.issuer} · {cert.date}
            </p>
          </div>
          <div className="flex gap-3">
            {cert.verify && (
              <a href={cert.verify} target="_blank" rel="noopener noreferrer"
                 className="rounded-full px-5 py-2 text-sm font-medium text-white"
                 style={{ background: "#ff4829" }}>
                Verify
              </a>
            )}
            <button onClick={onClose} className="rounded-full px-5 py-2 text-sm font-medium"
                    style={{ background: "#f8dccb" }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PortfolioFolders() {
  const [activeId, setActiveId] = useState(null)

  // Open a modal whenever the hash matches a project or certificate id
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1)
      setActiveId(DETAILS[id] || CERT_DETAILS[id] ? id : null)
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  // Close and clear the hash so the same card can be opened again
  const close = () => {
    window.history.replaceState(null, "", window.location.pathname + window.location.search)
    setActiveId(null)
  }

  return (
    <section
      id="projects"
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
        <GlassFolder label="Projects" meta={PROJECTS.length + " projects"} art={INK_ORANGE}
                     seed={5} action="none" files={PROJECTS} appearDelay={0} />
        <GlassFolder label="Certificates" meta={CERTIFICATES.length + " certificates"} art={PEACH}
                     seed={9} action="none" files={CERTIFICATES} appearDelay={140} />
      </div>

      <p className="relative mt-14 font-mono text-[11px] uppercase"
         style={{ letterSpacing: "0.18em", color: "#77716e" }}>
        Hover to lean · Click to open · Pick a file to jump to it
      </p>

      {activeId && DETAILS[activeId] && (
        <ProjectModal project={DETAILS[activeId]} onClose={close} />
      )}
      {activeId && CERT_DETAILS[activeId] && (
        <CertificateModal cert={CERT_DETAILS[activeId]} onClose={close} />
      )}
    </section>
  )
}