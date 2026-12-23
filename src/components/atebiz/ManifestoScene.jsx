import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./fx";
import { useLive } from "./kinetic";

/* Tres frases, tres gestos: las celdas se borran, los puntos se entienden, la bola no frena */

const COLS = 16, ROWS = 3;
function Cells() {
  return (
    <div className="nx-cells w-full h-full grid gap-[3px] p-[10px]" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
      {Array.from({ length: COLS * ROWS }).map((_, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const keep = r === 1 && c === COLS - 2;
        return <i key={i} className={keep ? "is-keep" : ""} style={{ animationDelay: `${(c * 0.09 + ((i * 7) % 5) * 0.06).toFixed(2)}s` }} />;
      })}
    </div>
  );
}

const DOTS = [[14, 62], [40, 30], [66, 70], [92, 40], [120, 58], [146, 22], [172, 48], [198, 30], [226, 44], [252, 16], [280, 26]];
function Brain() {
  const d = "M6 66 C60 62 84 52 130 46 S220 34 294 14";
  return (
    <svg viewBox="0 0 300 84" preserveAspectRatio="none" className="w-full h-full" style={{ overflow: "visible" }}>
      {DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#fff" opacity=".45" className="nx-blink" style={{ animationDelay: `${i * 0.13}s` }} />)}
      <path d={d} pathLength="1" fill="none" stroke="#D4F25F" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="nx-think" />
    </svg>
  );
}

function Glide() {
  return (
    <div className="relative w-full h-full">
      <span className="absolute inset-x-[14px] top-1/2 h-[2px] -translate-y-1/2 rounded-full" style={{ background: "rgba(255,255,255,.18)" }} />
      <span className="nx-glide-track absolute inset-y-0 left-0 right-[1em]"><i className="nx-glide" /></span>
    </div>
  );
}

const ART = [Cells, Brain, Glide];

function Row({ i, text, p, reduce }) {
  const a = 0.06 + i * 0.2;
  const o = useTransform(p, [a, a + 0.22], [0.12, 1]);
  const x = useTransform(p, [a, a + 0.26], [reduce ? 0 : -40, 0]);
  const skewX = useTransform(p, [a, a + 0.26], [reduce ? 0 : -12, 0]);
  const w = useTransform(p, [a + 0.05, a + 0.32], [reduce ? "100%" : "12%", "100%"]);
  const Art = ART[i];
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-3 sm:py-[1.6vh]" style={{ borderTop: "1px solid rgba(255,255,255,.16)" }}>
      <motion.span className="block whitespace-nowrap font-bold tracking-[-0.045em] leading-[1.12] text-[clamp(38px,min(7.4vw,12.5vh),104px)] pr-[0.06em]" style={{ fontFamily: "var(--font-heading)", opacity: o, x, skewX, color: i === 1 ? "#D4F25F" : "#fff" }}>
        {text}
      </motion.span>
      <span className="w-full sm:w-auto sm:flex-1 min-w-0 h-[40px] sm:h-[clamp(52px,8.6vh,84px)]" aria-hidden="true">
        <motion.span className="nx-pillart block h-full" style={{ width: w, opacity: o }}><Art /></motion.span>
      </span>
    </div>
  );
}

export function Manifesto() {
  const { t } = useI18n();
  const c = t.cta;
  const phrases = t.home.manifesto.words.match(/[^.]+\./g).map((s) => s.trim());
  const target = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 90%", "start 5%"] });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 30, mass: 0.3 });
  const [liveRef, live] = useLive("50px");

  return (
    <section id="manifiesto" ref={target} className="nx-field nx-field-black relative nx-scene">
      <div ref={liveRef} className="nx-wrap w-full" data-live={live ? "1" : "0"}>
        <div className="nx-eyebrow"><b>{c.tag}</b></div>
        <h2 className="mt-5">
          {phrases.map((s, i) => <Row key={s} i={i} text={s} p={p} reduce={reduce} />)}
        </h2>
        <div className="pt-7 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)] gap-8 lg:gap-14" style={{ borderTop: "1px solid rgba(255,255,255,.16)" }}>
          <Reveal as="p" className="nx-lead !text-[17px]" y={20}>
            {c.desc1} <b>{c.descHighlight}</b>
            {c.desc2}
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {c.pillars.map((x, i) => (
              <Reveal key={x.title} y={24} delay={i * 0.08}>
                <h3 className="font-semibold text-[19px] tracking-[-0.02em]" style={{ color: "#fff" }}>{x.title}</h3>
                <p className="text-[14.5px] leading-relaxed mt-1.5" style={{ color: "#B9BDB6" }}>{x.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
