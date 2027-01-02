
import { useState, useEffect, useRef } from "react";

const STEPS = [
  {
    name: "Wellness",
    title: "What would you like to focus on?",
    options: [
      "Diabetes & blood sugar management",
      "Skin health & skincare",
      "Hair health & hair fall",
      "Bone & joint health",
      "Hormonal health & balance",
      "PCOS & menstrual wellness",
      "Digestive & gut health",
      "Sleep-related concerns",
      "Stress & mental wellbeing",
      "Weight management",
      "Thyroid-related concerns",
      "Heart health",
      "Women's wellness",
      "Men's wellness",
      "Kidney & urinary wellness",
      "Respiratory health",
      "Immunity & general wellness",
      "Preventive & holistic healthcare",
    ],
  },
  {
    name: "Interests",
    title: "What interests you?",
    options: [
      "Ayurveda consultations",
      "Ayurvedic medicines & herbs",
      "Holistic wellness",
      "Natural skincare & haircare",
      "Ayurveda knowledge & articles",
      "Lifestyle & daily wellness",
    ],
  },
  {
    name: "Time",
    title: "When works for you?",
    options: [
      ["Morning", "09:00 AM – 12:00 PM IST"],
      ["Afternoon", "12:00 PM – 03:00 PM IST"],
      ["Evening", "03:00 PM – 06:00 PM IST"],
      ["Night", "06:00 PM – 09:00 PM IST"],
      ["Late night", "09:00 PM – 12:00 AM IST"],
    ],
  },
  {
    name: "Language",
    title: "Which languages feel like home?",
    options: ["English", "Hindi", "Gujarati"],
    more: [
      "Assamese", "Bengali", "Bodo", "Dogri", "Kannada",
      "Kashmiri", "Konkani", "Maithili", "Malayalam",
      "Manipuri", "Marathi", "Nepali", "Odia", "Punjabi",
      "Sanskrit", "Santali", "Sindhi", "Tamil", "Telugu", "Urdu",
    ],
  },
];

const TINTS = ["#D2E69E", "#DCEBB3", "#E4EFC4", "#D2E69E"];

const ICONS = {
  "Diabetes & blood sugar management": "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11ZM9.5 14h5M12 11.5v5",
  "Skin health & skincare": "M10 5c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8ZM18 3v5M15.5 5.5h5",
  "Hair health & hair fall": "M6 3c5 6-3 11 2 18M11 3c5 6-3 11 2 18M16 3c5 6-3 11 2 18",
  "Bone & joint health": "M14.5 9.5l-5 5M14.5 9.5C13 8 13 4 16 4c2 0 2.5 1.5 2.5 1.5S20 6 20 8c0 3-4 3-5.5 1.5M9.5 14.5C11 16 11 20 8 20c-2 0-2.5-1.5-2.5-1.5S4 18 4 16c0-3 4-3 5.5-1.5",
  "Hormonal health & balance": "M3 12c3-8 6-8 9 0s6 8 9 0M3 17h2M19 7h2",
  "PCOS & menstrual wellness": "M20 12a8 8 0 1 1-3-6.2M17 2v4h-4M12 8c2 2.5 3 4 3 5.5a3 3 0 0 1-6 0c0-1.5 1-3 3-5.5Z",
  "Digestive & gut health": "M10 3v5c0 2-6 2-6 7 0 4 4 6 8 5 5-1 8-5 8-9 0-3-2-5-5-4-1 .5-2 .5-2-1V3",
  "Sleep-related concerns": "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5ZM15 3h5l-5 5h5",
  "Stress & mental wellbeing": "M12 5c3 3 3 9 0 13-3-4-3-10 0-13ZM12 18c-5 0-8-3-9-8 5 0 8 3 9 8ZM12 18c5 0 8-3 9-8-5 0-8 3-9 8Z",
  "Weight management": "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM8 10a6 6 0 0 1 8 0M12 12l2-3",
  "Thyroid-related concerns": "M12 13C10 7 5 4 4 8s0 12 4 11c2-.5 2-3 4-3s2 2.5 4 3c4 1 5-7 4-11s-6-1-8 5Z",
  "Heart health": "M12 20S3 15 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 6-9 11-9 11ZM6 12h3l1.5-3 3 6 1.5-3h3",
  "Women's wellness": "M12 3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM12 14v7M9 18h6",
  "Men's wellness": "M10 9a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM14 10.5L20 4M15 4h5v5",
  "Kidney & urinary wellness": "M10 3C6 3 4 7 4 11s2 8 6 8c3 0 3-3 1-5s-1-3 1-4 1-7-2-7ZM11 12c4 0 5 4 5 9",
  "Respiratory health": "M12 3v8M10 7c-2-2-4 0-5 3l-2 7c-.5 2 1 4 3 4 4 0 5-4 5-8M14 7c2-2 4 0 5 3l2 7c.5 2-1 4-3 4-4 0-5-4-5-8",
  "Immunity & general wellness": "M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5l8-3ZM8 12l3 3 5-6",
  "Preventive & holistic healthcare": "M12 3l2.5 5 5.5.8-4 4 1 5.7-5-2.7-5 2.7 1-5.7-4-4 5.5-.8L12 3Z",
  "Ayurveda consultations": "M5 3v6a5 5 0 0 0 10 0V3M10 14v2a4.5 4.5 0 0 0 9 0v-2",
  "Ayurvedic medicines & herbs": "M4 11h16c0 5-3 9-8 9s-8-4-8-9ZM13 11l5-8M8 21h8",
  "Holistic wellness": "M5 19C4 9 10 4 20 4c0 10-5 16-15 15ZM4 20L14 10",
  "Natural skincare & haircare": "M8 10h8v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1ZM10 10V6h4v4M12 6V3h5",
  "Ayurveda knowledge & articles": "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14",
  "Lifestyle & daily wellness": "M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 10v5M4 9c3 3 13 3 16 0M5 21l7-6 7 6",
  Morning: "M3 18h18M7 18a5 5 0 0 1 10 0M12 3v7M9 6l3-3 3 3",
  Afternoon: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2",
  Evening: "M3 18h18M7 18a5 5 0 0 1 10 0M12 3v7M9 7l3 3 3-3",
  Night: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  "Late night": "M18 15.5A8 8 0 0 1 8.5 6a8 8 0 1 0 9.5 9.5Z",
};

const LETTERS = {
  English: "A",
  Hindi: "अ",
  Gujarati: "અ",
  Bengali: "অ",
  Marathi: "म",
  Tamil: "அ",
  Telugu: "అ",
  Kannada: "ಅ",
  Malayalam: "അ",
  Punjabi: "ਅ",
  Odia: "ଅ",
  Urdu: "ا",
  Assamese: "ৰ",
};

function Icon({ name }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name] || "M4 4h16v13H9l-5 4Z"} />
      {LETTERS[name] && (
        <text
          x="12"
          y="14"
          textAnchor="middle"
          fontSize="8.5"
          fill="currentColor"
          stroke="none"
        >
          {LETTERS[name]}
        </text>
      )}
    </svg>
  );
}

/* ANIMATED AURA BACKGROUND */

function Aura({ step = 0, count = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame;
    let width = 0;
    let height = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const blobs = [
        { x: 0.34, y: 0.35, r: 0.34, speed: 0.32, phase: 0 },
        { x: 0.72, y: 0.68, r: 0.28, speed: 0.24, phase: 2.1 },
        { x: 0.62, y: 0.18, r: 0.19, speed: 0.2, phase: 4.2 },
      ];

      blobs.forEach((blob, index) => {
        const driftX =
          Math.sin(elapsed * blob.speed + blob.phase) * 0.07;
        const driftY =
          Math.cos(elapsed * blob.speed * 0.8 + blob.phase) * 0.06;

        const x = (blob.x + driftX) * width;
        const y = (blob.y + driftY) * height;
        const radius = Math.max(width, height) * blob.r;

        const gradient = ctx.createRadialGradient(
          x, y, 0, x, y, radius
        );

        gradient.addColorStop(
          0,
          index === step % 3
            ? "rgba(255,255,255,0.62)"
            : "rgba(255,255,255,0.38)"
        );
        gradient.addColorStop(0.55, "rgba(255,255,255,0.12)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      });

      const pulse = 0.5 + Math.sin(elapsed * 1.2) * 0.08;

      ctx.beginPath();
      ctx.arc(
        width * 0.52,
        height * 0.48,
        Math.min(width, height) * (0.12 + count * 0.003),
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(255,255,255,${0.035 + pulse * 0.025})`;
      ctx.fill();

      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [step, count]);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}

/* CURSOR + CARD GLOW WITH AUTOMATIC FADE */

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const hideTimer = useRef(null);

  useEffect(() => {
    if (
      !window.matchMedia(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)"
      ).matches
    ) {
      return;
    }

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let raf;

    let activeCard = null;
    let cardGlowTimer = null;

    const showGlow = () => {
      dot.current?.classList.remove("hidden");
      ring.current?.classList.remove("hidden");

      clearTimeout(hideTimer.current);

      hideTimer.current = setTimeout(() => {
        dot.current?.classList.add("hidden");
        ring.current?.classList.add("hidden");
      }, 1100);
    };

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;

      if (!dot.current || !ring.current) return;

      dot.current.style.transform = `translate(${x}px,${y}px)`;

      const target =
        e.target instanceof Element ? e.target : null;

      const card = target?.closest(".opt") || null;

      ring.current.classList.toggle("card", !!card);
      ring.current.classList.toggle(
        "big",
        !card && !!target?.closest("button:not(:disabled)")
      );

      if (activeCard !== card) {
        clearTimeout(cardGlowTimer);
        activeCard?.classList.remove("glowing");
        activeCard = card;
      }

      if (card) {
        card.classList.add("glowing");
        clearTimeout(cardGlowTimer);

        cardGlowTimer = setTimeout(() => {
          card.classList.remove("glowing");

          if (activeCard === card) {
            activeCard = null;
          }
        }, 1000);
      }

      showGlow();
    };

    const ripple = (e) => {
      const el = document.createElement("span");

      el.className = "aq-ripple";
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";

      el.onanimationend = () => el.remove();

      document.body.appendChild(el);
      showGlow();
    };

    const follow = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;

      if (ring.current) {
        ring.current.style.transform =
          `translate(${rx}px,${ry}px)`;
      }

      raf = requestAnimationFrame(follow);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", ripple);

    follow();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hideTimer.current);
      clearTimeout(cardGlowTimer);

      activeCard?.classList.remove("glowing");

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", ripple);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <i ref={dot} className="cur" />
      <i ref={ring} className="cur ring" />
    </div>
  );
}

const tilt = (e) => {
  if (e.pointerType !== "mouse") return;

  const el = e.currentTarget;
  const b = el.getBoundingClientRect();

  const x = (e.clientX - b.left) / b.width;
  const y = (e.clientY - b.top) / b.height;

  el.style.setProperty("--x", x * 100 + "%");
  el.style.setProperty("--y", y * 100 + "%");
  el.style.setProperty("--rx", (0.5 - y) * 10 + "deg");
  el.style.setProperty("--ry", (x - 0.5) * 10 + "deg");
};

const untilt = (e) => {
  ["--rx", "--ry"].forEach((v) =>
    e.currentTarget.style.removeProperty(v)
  );
};

const css = `
.aq {
  --paper: #FBFAF6;
  --sand: #D2E69E;
  --ink: #344F3B;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: Helvetica, "Helvetica Neue", Arial, sans-serif;
  display: flex;
  flex-direction: column;
  position: relative;
  isolation: isolate;
}

.aq * {
  box-sizing: border-box;
  margin: 0;
}

.aq button {
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.aq button:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
}

.aq header,
.aq main,
.aq footer {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding-inline: clamp(20px, 5vw, 56px);
}

.aq header {
  padding-top: 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.aq .logo {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -.03em;
}

.aq .bars {
  display: flex;
  gap: 6px;
  width: min(220px, 45vw);
}

.aq .bars i {
  flex: 1;
  height: 2px;
  background: var(--sand);
  overflow: hidden;
}

.aq .bars i::after {
  content: '';
  display: block;
  height: 100%;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .8s cubic-bezier(.16,1,.3,1);
}

.aq .bars i.on::after {
  transform: scaleX(1);
}

.aq main {
  flex: 1;
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(32px, 7vw, 96px);
  padding-block: clamp(48px, 10vh, 112px) 140px;
  align-content: start;
}

.aq .q {
  position: sticky;
  top: 48px;
  align-self: start;
}

.aq h1 {
  font-size: clamp(40px, 5.2vw, 68px);
  font-weight: 300;
  line-height: 1.02;
  letter-spacing: -.045em;
  text-wrap: balance;
}

.aq .q p {
  margin-top: 20px;
  opacity: .6;
  font-size: 15px;
  line-height: 1.6;
}

.aq .list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-content: start;
}

.aq .opt {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 18px 15px 22px;
  border-radius: 99px;
  border: 1px solid var(--sand);
  background: transparent;
  text-align: left;
  transition: background .35s, color .35s, border-color .35s, transform .15s;
  animation: rise .7s cubic-bezier(.16,1,.3,1) both;
}

.aq .opt:active {
  transform: scale(.97);
}

.aq .opt[aria-pressed=true] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.aq .opt small {
  opacity: .6;
  font-size: 13px;
}

.aq .dot {
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 50%;
  border: 1px solid currentColor;
  display: grid;
  place-items: center;
  font-size: 11px;
  opacity: .35;
}

.aq [aria-pressed=true] .dot {
  opacity: 1;
  background: var(--sand);
  color: var(--ink);
  border-color: var(--sand);
}

.aq .stack {
  flex-direction: column;
  flex-wrap: nowrap;
}

.aq .stack .opt {
  justify-content: space-between;
  padding-block: 21px;
}

.aq .link {
  background: none;
  border: 0;
  border-bottom: 1px solid;
  padding: 4px 0;
  margin-top: 14px;
  width: 100%;
  text-align: left;
}

.aq footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding-block: 20px calc(20px + env(safe-area-inset-bottom));
  display: flex;
  justify-content: space-between;
  background: var(--paper);
  z-index: 10;
}

.aq .btn {
  border-radius: 99px;
  padding: 15px 34px;
  border: 1px solid var(--ink);
  background: transparent;
  transition: opacity .3s, transform .3s, box-shadow .3s;
}

.aq .solid {
  background: var(--ink);
  color: var(--paper);
}

.aq .btn:disabled {
  opacity: .25;
  cursor: not-allowed;
}

.aq h1,
.aq .q p {
  animation: rise .9s cubic-bezier(.16,1,.3,1) both;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
    filter: blur(6px);
  }
}

.aq .stage {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  width: 34vw;
  height: 100vh;
  overflow: hidden;
  background: var(--sand);
  transition: background 1.2s;
  z-index: -1;
}

.aq .stage canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.aq .stage::before {
  content: '';
  position: absolute;
  inset: -20%;
  background:
    radial-gradient(circle at 35% 35%, #fff9, transparent 45%),
    radial-gradient(circle at 70% 70%, #fff6, transparent 40%);
  animation: drift 14s ease-in-out infinite alternate;
}

.aq .stage b {
  position: absolute;
  left: 32px;
  bottom: 24px;
  font-size: clamp(72px, 11vw, 168px);
  font-weight: 300;
  letter-spacing: -.06em;
  line-height: 1;
  animation: rise 1s both;
}

.aq header,
.aq main,
.aq footer {
  margin: 0;
  max-width: none;
  width: 66vw;
  margin-left: 34vw;
}

.aq main {
  grid-template-columns: 1fr;
  gap: 36px;
  padding-top: clamp(40px, 8vh, 88px);
}

.aq .q {
  position: static;
}

.aq h1 {
  font-size: clamp(38px, 4.2vw, 62px);
}

.aq footer {
  right: auto;
  background: #FBFAF6D9;
  backdrop-filter: blur(16px);
}

.aq .opt {
  background: #fff8;
  backdrop-filter: blur(8px);
}

.aq .list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 14px;
}

.aq .list.stack {
  grid-template-columns: 1fr;
}

.aq .opt {
  position: relative;
  overflow: hidden;
  flex-direction: column-reverse;
  align-items: flex-start;
  justify-content: space-between;
  min-height: 132px;
  padding: 20px;
  border-radius: 22px;
  animation-fill-mode: backwards;
  transform: perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
  transition: transform .2s ease-out, box-shadow .4s, background .35s, color .35s, border-color .35s;
}

.aq .stack .opt {
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  min-height: 100px;
  padding: 22px 24px;
  gap: 18px;
}

.aq .opt::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity .4s;
  background: radial-gradient(220px circle at var(--x,50%) var(--y,50%), #D2E69E99, transparent 65%);
}

/* Card glow is controlled by JavaScript, not by hover. */

.aq .opt.glowing::after {
  opacity: 1;
}

.aq .opt.glowing {
  box-shadow: 0 22px 40px -22px #344F3B55;
}

.aq .opt.glowing .ico {
  transform: translateY(-3px) scale(1.1);
}

.aq .opt .dot {
  transition: transform .5s cubic-bezier(.34,1.8,.5,1);
}

.aq .opt[aria-pressed=true] .dot {
  transform: scale(1.3);
}

.aq .btn:not(:disabled):hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -12px #344F3B88;
}

.aq .opt {
  background: linear-gradient(135deg, #fff 0%, #FBFAF6 55%, #E9F2CF 100%);
}

.aq .opt[aria-pressed=true] {
  background: linear-gradient(135deg, #263B2C 0%, #344F3B 55%, #4A6B50 100%);
}

.aq .opt {
  flex-direction: column;
}

.aq .opt .ico {
  width: 34px;
  height: 34px;
  flex: none;
  transition: transform .5s cubic-bezier(.34,1.8,.5,1);
}

.aq .opt .dot {
  position: absolute;
  top: 16px;
  right: 16px;
}

/* TIME SLOT READABILITY */

.aq .stack .opt .dot {
  position: static;
  order: 1;
  margin-left: auto;
  flex-shrink: 0;
}

.aq .stack .opt .ico {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
}

.aq .stack .opt > span:not(.dot) {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
}

.aq .stack .opt small {
  display: block;
  font-size: 17px;
  line-height: 1.4;
  font-weight: 700;
  opacity: 1;
  color: var(--ink);
  white-space: nowrap;
  margin-left: auto;
}

.aq .stack .opt[aria-pressed=true] small {
  color: var(--sand);
}

/* COMPACT DESKTOP LAYOUT */

@media (min-width: 861px) {
  .aq main {
    padding-top: 35px;
    padding-bottom: 100px;
    gap: 22px;
  }

  .aq .q p {
    margin-top: 12px;
  }

  .aq .list {
    gap: 10px;
  }

  .aq .opt {
    min-height: 105px;
    padding: 15px;
  }

  .aq .stack .opt {
    min-height: 72px;
    padding: 12px 18px;
    gap: 14px;
  }

  .aq .stack .opt .ico {
    width: 28px;
    height: 28px;
  }

  .aq .stack .opt > span:not(.dot) {
    font-size: 15px;
  }

  .aq .stack .opt small {
    font-size: 14px;
  }
}

/* CURSOR */

.cur {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 99;
  pointer-events: none;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px !important;
  border-radius: 50%;
  background: #fff;
  mix-blend-mode: difference;
  transition: opacity .5s ease;
}

.cur.hidden {
  opacity: 0;
}

.cur.ring {
  width: 22px;
  height: 22px;
  margin: -11px 0 0 -11px !important;
  background: transparent;
  border: 1px solid #fff;
  transition: opacity .5s ease, width .3s, height .3s, margin .3s, background .3s;
}

.cur.ring.big {
  width: 28px;
  height: 28px;
  margin: -14px 0 0 -14px !important;
  background: #ffffff26;
}

.cur.ring.card {
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px !important;
}

.aq-ripple {
  position: fixed;
  z-index: 98;
  width: 12px;
  height: 12px;
  margin: -6px;
  border: 1px solid #344F3B;
  border-radius: 50%;
  pointer-events: none;
  animation: ripple .6s ease-out forwards;
}

@keyframes ripple {
  to {
    transform: scale(7);
    opacity: 0;
  }
}

@keyframes drift {
  to {
    transform: translate(9%,7%) rotate(12deg);
  }
}

/* COMPLETION */

.aq .restart-btn {
  margin-top: 32px;
  padding: 15px 32px;
  min-width: 180px;
  border-radius: 50px;
  border: 1px solid var(--ink);
  background: var(--ink);
  color: var(--paper);
  font-size: 14px;
  font-weight: 600;
  transition: transform .3s ease, box-shadow .3s ease, background .3s ease;
}

.aq .restart-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px -12px #344F3B88;
  background: #253B2C;
}

/* TABLET */

@media(max-width: 860px) {
  .aq .stage {
    position: relative;
    width: 100%;
    height: 34vh;
    z-index: 0;
  }

  .aq header,
  .aq main,
  .aq footer {
    width: 100%;
    margin-left: 0;
  }

  .aq main {
    padding-top: 36px;
  }

  .aq footer {
    position: sticky;
  }
}

/* MOBILE: THREE COLUMNS FOR ALL QUESTIONS */

@media(max-width: 600px) {
  .aq header {
    padding-inline: 16px;
  }

  .aq main {
    padding-inline: 14px;
    padding-top: 28px;
    padding-bottom: 110px;
    gap: 25px;
  }

  .aq .list,
  .aq .list.stack {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 9px;
  }

  .aq .opt,
  .aq .stack .opt {
    min-width: 0;
    min-height: 112px;
    padding: 12px 7px;
    border-radius: 15px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
  }

  .aq .opt .ico,
  .aq .stack .opt .ico {
    width: 25px;
    height: 25px;
  }

  .aq .opt > span:not(.dot) {
    font-size: 11px;
    line-height: 1.3;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .aq .opt .dot,
  .aq .stack .opt .dot {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 14px;
    height: 14px;
    font-size: 9px;
    margin: 0;
  }

  .aq .stack .opt {
    min-height: 120px;
    gap: 7px;
  }

  .aq .stack .opt > span:not(.dot) {
    font-size: 12px;
  }

  .aq .stack .opt small {
    width: 100%;
    margin: 0;
    white-space: normal;
    overflow-wrap: anywhere;
    text-align: center;
    font-size: 10px;
    line-height: 1.35;
    font-weight: 700;
  }

  .aq footer {
    gap: 12px;
    padding-inline: 16px;
  }

  .aq .btn {
    padding: 12px 20px;
    font-size: 13px;
  }

  .aq .restart-btn {
    width: 100%;
    max-width: 250px;
  }
}

@media(prefers-reduced-motion: reduce) {
  .aq *,
  .aq i::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

export default function AuraOnboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState([[], [], [], []]);
  const [more, setMore] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step, done]);

  const toggle = (label) => {
    setPicked((all) =>
      all.map((list, i) =>
        i !== step
          ? list
          : list.includes(label)
            ? list.filter((x) => x !== label)
            : [...list, label]
      )
    );
  };

  const startOver = () => {
    setStep(0);
    setPicked([[], [], [], []]);
    setMore(false);
    setDone(false);
  };

  const next = () => {
    if (!picked[step].length) return;

    if (step < 3) {
      setStep(step + 1);
      setMore(false);
      return;
    }

    onComplete?.({
      wellness: picked[0],
      interests: picked[1],
      times: picked[2],
      languages: picked[3],
    });

    setDone(true);
  };

  const s = STEPS[step];
  const options = more && s.more ? [...s.options, ...s.more] : s.options;

  return (
    <div className="aq">
      <style>{css}</style>
      <Cursor />

      <div className="stage" style={{ backgroundColor: TINTS[step] }}>
        <Aura step={step} count={done ? 6 : picked[step].length} />
        <b key={step} aria-hidden="true">0{step + 1}</b>
      </div>

      <header>
        <span className="logo">AURA</span>

        <div
          className="bars"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={done ? 4 : step + 1}
        >
          {STEPS.map((x, i) => (
            <i key={x.name} className={done || i <= step ? "on" : ""} />
          ))}
        </div>
      </header>

      {done ? (
        <main>
          <div className="q">
            <h1>You're all set.</h1>

            <p>
              Your preferences will help personalise your AURA experience.
            </p>

            <button
              type="button"
              className="restart-btn"
              onClick={startOver}
            >
              ↻ Start Over
            </button>
          </div>
        </main>
      ) : (
        <>
          <main key={step}>
            <div className="q">
              <h1>{s.title}</h1>

              <p>
                Question {step + 1} of 4. Select all that apply.
              </p>
            </div>

            <div>
              <div
                className={"list" + (step === 2 ? " stack" : "")}
                role="group"
                aria-label={s.name}
              >
                {options.map((o, i) => {
                  const [label, time] = Array.isArray(o) ? o : [o];
                  const on = picked[step].includes(label);

                  return (
                    <button
                      type="button"
                      key={label}
                      className="opt"
                      aria-pressed={on}
                      style={{
                        animationDelay: `${Math.min(i, 14) * 35}ms`,
                      }}
                      onClick={() => toggle(label)}
                      onPointerMove={tilt}
                      onPointerLeave={untilt}
                    >
                      <Icon name={label} />

                      <span className="dot" aria-hidden="true">
                        {on ? "✓" : ""}
                      </span>

                      <span style={{ flex: time ? 1 : "none" }}>
                        {label}
                      </span>

                      {time && <small>{time}</small>}
                    </button>
                  );
                })}
              </div>

              {s.more && (
                <button
                  type="button"
                  className="link"
                  aria-expanded={more}
                  onClick={() => setMore(!more)}
                >
                  {more
                    ? "Show fewer languages"
                    : "Other Indian languages"}
                </button>
              )}
            </div>
          </main>

          <footer>
            <button
              type="button"
              className="btn"
              disabled={step === 0}
              onClick={() => {
                setStep(step - 1);
                setMore(false);
              }}
            >
              Back
            </button>

            <button
              type="button"
              className="btn solid"
              disabled={!picked[step].length}
              onClick={next}
            >
              {step === 3 ? "Complete" : "Continue"}
            </button>
          </footer>
        </>
      )}
    </div>
  );
}
