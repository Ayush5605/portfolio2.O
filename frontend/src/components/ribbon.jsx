"use client"

import * as React from "react"

/**
 * HelixRibbon: only the 3D ribbon. A band of cards bent around a helix rises
 * through the screen and spins past as you scroll. The section pins its stage
 * for "screens" screen heights of scroll.
 *
 * Props (all optional):
 *   cards       [{ src, title }]  up to twelve images, about 3:2 (default: generated AI / Spring Boot / MERN cards)
 *   height      stage height, a definite length            (default "100svh")
 *   screens     screen heights of scroll the story takes   (default 4)
 *   background  field colour                               (default "#f6f4f0")
 *   className   extra classes for the section
 */

/* ----------------------------- the cards ----------------------------- */
// Each card is a small SVG built here and used as a data URI, so there are no image files to host.
// Colours follow the hero: cream page, ink black, the orange of the name and the peach of the book covers.

const INK = "#171412"
const CREAM = "#f6f4f0"
const ORANGE = "#ff4829"
const PEACH = "#f8dccb"
const FONT = "Inter,'Helvetica Neue',Arial,sans-serif"

// AI: a small neural network, one node picked out in orange
function neural(node) {
  const cols = [
    [390, [90, 160, 230]],
    [470, [70, 125, 180, 235]],
    [550, [110, 200]],
  ]
  let s = ""
  for (let a = 0; a < cols.length - 1; a++)
    for (const y1 of cols[a][1])
      for (const y2 of cols[a + 1][1])
        s += `<line x1="${cols[a][0]}" y1="${y1}" x2="${cols[a + 1][0]}" y2="${y2}" stroke="${node}" stroke-opacity=".3" stroke-width="2"/>`
  for (const [x, ys] of cols)
    for (const y of ys) s += `<circle cx="${x}" cy="${y}" r="13" fill="${x === 470 && y === 180 ? ORANGE : node}"/>`
  return s
}

// Spring Boot: an orange leaf with an ink sun
function leaf() {
  return (
    `<circle cx="396" cy="84" r="14" fill="${INK}"/>` +
    `<path d="M400 240C390 150 450 80 560 60C575 170 520 240 400 240Z" fill="${ORANGE}"/>` +
    `<path d="M410 235C455 175 500 125 548 82" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
  )
}

// MERN: four slabs, one per letter
function stack() {
  const fills = [INK, CREAM, PEACH, INK]
  const texts = [CREAM, INK, INK, CREAM]
  return ["MongoDB", "Express", "React", "Node"]
    .map(
      (t, i) =>
        `<rect x="${360 + i * 10}" y="${62 + i * 48}" width="190" height="38" rx="10" fill="${fills[i]}"/>` +
        `<text x="${380 + i * 10}" y="${87 + i * 48}" font-family="${FONT}" font-size="18" font-weight="700" fill="${texts[i]}">${t}</text>`,
    )
    .join("")
}

const THEMES = {
  ai: { bg: INK, fg: CREAM, sub: "rgba(246,244,240,.7)", pill: ORANGE, pillText: CREAM, rule: ORANGE, glyph: () => neural(CREAM) },
  spring: { bg: PEACH, fg: INK, sub: "rgba(23,20,18,.65)", pill: ORANGE, pillText: CREAM, rule: ORANGE, glyph: () => leaf() },
  mern: { bg: ORANGE, fg: CREAM, sub: "rgba(246,244,240,.85)", pill: INK, pillText: CREAM, rule: CREAM, glyph: () => stack() },
}

export function makeCard(theme, tag, title, sub) {
  const t = THEMES[theme]
  const label = title.toUpperCase()
  const size = label.length > 12 ? 40 : 54
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">` +
    `<rect width="600" height="400" fill="${t.bg}"/>` +
    t.glyph() +
    `<rect x="36" y="36" width="96" height="30" rx="15" fill="${t.pill}"/>` +
    `<text x="84" y="56" font-family="${FONT}" font-size="14" font-weight="700" fill="${t.pillText}" text-anchor="middle" letter-spacing="1.5">${tag}</text>` +
    `<rect x="36" y="244" width="52" height="4" fill="${t.rule}"/>` +
    `<text x="36" y="312" font-family="${FONT}" font-size="${size}" font-weight="900" fill="${t.fg}" letter-spacing="-1">${label}</text>` +
    `<text x="36" y="354" font-family="${FONT}" font-size="24" fill="${t.sub}">${sub}</text>` +
    `<rect x="1.5" y="1.5" width="597" height="397" fill="none" stroke="${INK}" stroke-opacity=".14" stroke-width="3"/>` +
    `</svg>`
  return { src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), title: title + " - " + sub }
}

// Three themes, interleaved so the ribbon alternates between them.
export const TECH_CARDS = [
  makeCard("ai", "AI", "AI / ML", "Pose estimation"),
  makeCard("spring", "JAVA", "Spring Boot", "Microservices"),
  makeCard("mern", "MERN", "MERN Stack", "Full-stack apps"),
  makeCard("ai", "AI", "Computer Vision", "MediaPipe · OpenCV"),
  makeCard("spring", "JAVA", "Event-driven", "Kafka · SAGA pattern"),
  makeCard("mern", "MERN", "React + Node", "REST APIs · JWT"),
  makeCard("ai", "AI", "Generative AI", "Gemini API"),
  makeCard("spring", "JAVA", "Spring Boot", "Redis caching"),
  makeCard("mern", "MERN", "MongoDB", "Atlas · Mongoose"),
  makeCard("ai", "AI", "Machine Learning", "Models in production"),
  makeCard("spring", "JAVA", "Java", "Spring Data · Security"),
  makeCard("mern", "MERN", "Express + Node", "Role-based access"),
]

/* ----------------------------- the ribbon ----------------------------- */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t)
const px = (v) => v.toFixed(2) + "px"

/** Cards per helix turn, slices per card, the turn's rise in card heights, and the tilt. */
const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

// The ribbon starts already rising into view (T0) and has left the top by the end (T1).
const T0 = 0.3
const T1 = 0.98

function ribbonState(p) {
  const t = T0 + (T1 - T0) * clamp01(p)
  return { t, rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI }
}



const CSS = [
  /* Main layout */
  ".hr-root{position:relative;width:100%;isolation:isolate}",
  ".hr-stage{position:sticky;top:0;width:100%;overflow:hidden;isolation:isolate}",

  /* Background layer */
  ".hr-backdrop{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background-image:radial-gradient(rgba(23,20,18,.10) 1px,transparent 1px);background-size:24px 24px}",

  /* Main background typography */
  ".hr-backdrop-title{position:absolute;top:17%;left:50%;transform:translateX(-50%);width:100%;text-align:center;font-family:Inter,Arial,sans-serif;font-size:clamp(48px,10vw,145px);font-weight:900;letter-spacing:-.075em;white-space:nowrap;color:#171412;opacity:.055}",

  ".hr-backdrop-subtitle{position:absolute;top:29%;left:50%;transform:translateX(-50%);font-size:11px;letter-spacing:6px;color:#171412;opacity:.48;white-space:nowrap}",

  /* Technology labels */
  ".hr-tech{position:absolute;display:flex;gap:10px;flex-wrap:wrap;max-width:220px}",
  ".hr-tech span{border:1px solid rgba(23,20,18,.16);border-radius:30px;padding:8px 13px;font-size:10px;letter-spacing:2px;color:#171412;opacity:.55}",
  ".hr-tech-left{left:5%;top:43%}",
  ".hr-tech-right{right:5%;top:48%;justify-content:flex-end}",

  /* Bottom caption */
  ".hr-backdrop-caption{position:absolute;bottom:12%;left:50%;transform:translateX(-50%);font-size:10px;letter-spacing:5px;color:#171412;opacity:.42;white-space:nowrap}",

  /* 3D Helix layer - preserve 3D rendering */
  ".hr-view{position:absolute;inset:0;perspective-origin:50% 50%;z-index:1}",
  ".hr-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hr-screw,.hr-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hr-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",

  /* Responsive */
  "@media(max-width:600px){",
  ".hr-backdrop-title{font-size:13vw}",
  ".hr-backdrop-subtitle{font-size:8px;letter-spacing:3px;top:27%}",
  ".hr-tech{max-width:125px;gap:6px}",
  ".hr-tech span{font-size:8px;padding:6px 9px}",
  ".hr-tech-left{left:3%;top:43%}",
  ".hr-tech-right{right:3%;top:48%}",
  ".hr-backdrop-caption{font-size:8px;letter-spacing:3px}",
  "}"
].join("\n")



export default function HelixRibbon({
  cards = TECH_CARDS,
  height = "100svh",
  screens = 4,
  background = "#f6f4f0",
  className,
}) {
  const rootRef = React.useRef(null)
  const stageRef = React.useRef(null)
  const viewRef = React.useRef(null)
  const groupRef = React.useRef(null)
  const screwRef = React.useRef(null)
  // The first card rides at the top of the ribbon.
  const ribbon = cards.slice(0, 12).reverse()

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    if (!root || !stage || !view || !group || !screw) return
    const slices = Array.from(screw.children)
    const n = ribbon.length
    const S = HELIX.slices
    const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const L = { W: 0, H: 0, R: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0 }

    // ---- layout, redone on resize ----
    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      const cw = U * 0.4
      L.ch = cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI
      // two faces per slice, both readable: the back one is turned round and
      // shows the mirror segment, so the ribbon never shows reversed images
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        // 1px of overlap each side hides the anti-aliasing hairline at every seam
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" + (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }
      draw(true)
    }

    // ---- per frame ----
    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)
    const draw = (force) => {
      const { W, H } = L
      if (!W) return
      const hx = ribbonState(cur)
      if (hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
        return
      }
      group.style.visibility = "visible"
      const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
      const reach = H / 2 + span / 2 + L.ch * 1.6
      const rise = reach - hx.rise * 2 * reach
      const phi = hx.spin
      const screwY = -(L.pitch * phi) / (Math.PI * 2)
      const centre = -(span / 2) + screwY
      group.style.transform =
        "translate3d(" + px(-W * 0.04) + "," + px(rise - centre) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)"
      screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
      // faces turned away from the viewer are skipped; the near ones are shaded by how square-on they are
      for (let k = 0; k < slices.length; k++) {
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
        const c = k % 2 ? -Math.cos(a) : Math.cos(a)
        if (c < -0.05) continue
        const b = 0.66 + 0.34 * Math.max(0, c)
        if (force || Math.abs(b - shade[k]) > 0.015) {
          shade[k] = b
          slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
        }
      }
    }

    // ---- scroll and loop ----
    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }
    let raf = 0
    let last = performance.now()
    let visible = true
    const tick = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      goal = target()
      if (reduced) cur = goal
      else {
        cur += (goal - cur) * (1 - Math.exp(-dt / 110))
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    // the loop sleeps while the scene is off screen
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = target()
    draw(true)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [ribbon.length])

  return (
    <section
      ref={rootRef}
      className={"hr-root" + (className ? " " + className : "")}
      style={{ height: "calc(" + height + " * " + (screens + 1) + ")", background }}
      aria-label="Technology ribbon: AI, Spring Boot and MERN"
    >
      <style>{CSS}</style>
     
<div ref={stageRef} className="hr-stage" style={{ height, background }}>

  {/* Background content */}
  <div className="hr-backdrop" aria-hidden="true">

    <div className="hr-backdrop-title">
      ENGINEERING IDEAS
    </div>

    <div className="hr-backdrop-subtitle">
      CREATIVITY MEETS TECHNOLOGY
    </div>

    <div className="hr-tech hr-tech-left">
      <span>JAVA</span>
      <span>SPRING BOOT</span>
      <span>MICROSERVICES</span>
    </div>

    <div className="hr-tech hr-tech-right">
      <span>REACT</span>
      <span>NODE.JS</span>
      <span>PYTHON</span>
      <span>AI / ML</span>
    </div>

    <div className="hr-backdrop-caption">
      DESIGN · DEVELOP · DEPLOY
    </div>

  </div>

  {/* Existing 3D Helix */}
  <div ref={viewRef} className="hr-view">

          <div className="hr-scene">
            <div ref={groupRef} className="hr-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hr-screw">
                {ribbon.flatMap((card, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="hr-slice" style={{ backgroundImage: "url(" + JSON.stringify(card.src) + ")" }} />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
