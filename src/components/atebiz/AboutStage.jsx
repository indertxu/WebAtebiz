import React, { useRef } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import DataField from "./DataField";
import { ScrubText, useActiveIndex, useMedia, useStage } from "./morph";

/*
  /empresa — escena fija:
    0.00–0.12  titular y primer párrafo; el mapa asoma
    0.12–1.00  la ruta se dibuja: Valencia → Madrid → Dinamarca → +30 años
*/
const A = 0.12;
const N = 4;
const SEG = (1 - A) / N;
const seg = (i) => [A + i * SEG, A + (i + 1) * SEG];

// Posiciones aproximadas en un mapa abstracto de Europa (viewBox 400×320)
const NODES = [
  { code: "VLC", x: 118, y: 250 },
  { code: "MAD", x: 82, y: 222 },
  { code: "DK", x: 262, y: 70 },
];
const ROUTE = "M118 250 C 104 240, 92 232, 82 222 C 120 150, 190 92, 262 70";

function Node({ p, i, node }) {
  const [a] = seg(i);
  const on = useTransform(p, [a - 0.02, a + 0.04], [0.25, 1]);
  const r = useTransform(p, [a - 0.02, a + 0.04, a + SEG], [4, 9, 6]);
  const ring = useTransform(p, [a, a + SEG * 0.6], [6, 30]);
  const ringO = useTransform(p, [a, a + SEG * 0.6], [0.8, 0]);
  return (
    <g>
      <motion.circle cx={node.x} cy={node.y} r={ring} fill="none" stroke="var(--nx-accent)" strokeWidth="1" style={{ opacity: ringO }} />
      <motion.circle cx={node.x} cy={node.y} r={r} fill="var(--nx-accent)" style={{ opacity: on }} />
      <motion.text x={node.x + 14} y={node.y + 4} className="font-mono" fontSize="12" fill="var(--nx-fg)" style={{ opacity: on }}>
        {node.code}
      </motion.text>
    </g>
  );
}

function RouteMap({ p }) {
  const reduce = useReducedMotion();
  const len = useTransform(p, [seg(0)[0], seg(2)[0] + 0.03], [0, 1]);
  const yearsO = useTransform(p, [seg(3)[0] - 0.02, seg(3)[0] + 0.05], [0, 1]);
  const yearsS = useTransform(p, [seg(3)[0] - 0.02, seg(3)[0] + 0.08], [0.6, 1]);
  const yearsN = useTransform(p, [seg(3)[0], seg(3)[0] + SEG * 0.5], [0, 30]);
  const years = useTransform(yearsN, (v) => `+${Math.round(Math.max(0, Math.min(30, v)))}`);
  const rot = useTransform(p, [0, 1], [0, reduce ? 0 : 40]);
  return (
    <svg viewBox="40 40 340 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* rejilla de puntos */}
      {Array.from({ length: 13 }).map((_, x) =>
        Array.from({ length: 10 }).map((__, y) => (
          <circle key={`${x}-${y}`} cx={20 + x * 30} cy={20 + y * 31} r="1" fill="var(--nx-line-2)" />
        ))
      )}
      <motion.g style={{ rotate: rot, transformOrigin: "200px 160px", opacity: yearsO }}>
        <circle cx="200" cy="160" r="130" fill="none" stroke="var(--nx-line-2)" strokeDasharray="2 6" />
      </motion.g>
      <path d={ROUTE} fill="none" stroke="var(--nx-line-2)" strokeWidth="1.5" strokeDasharray="3 5" />
      <motion.path d={ROUTE} fill="none" stroke="var(--nx-accent)" strokeWidth="2.2" strokeLinecap="round" style={{ pathLength: len }} />
      {NODES.map((n, i) => (
        <Node key={n.code} p={p} i={i} node={n} />
      ))}
      <motion.g style={{ opacity: yearsO, scale: yearsS, transformOrigin: "300px 230px" }}>
        <rect x="236" y="196" width="132" height="70" rx="14" fill="var(--nx-card)" stroke="var(--nx-accent)" />
        <motion.text x="302" y="240" textAnchor="middle" className="font-mono" fontSize="30" fontWeight="600" fill="var(--nx-accent)">
          {years}
        </motion.text>
      </motion.g>
    </svg>
  );
}

export default function AboutStage() {
  const { t } = useI18n();
  const a = t.about;
  const desktop = useMedia("(min-width: 1024px)");
  const ref = useRef(null);
  const p = useStage(ref);
  const active = useActiveIndex(p, N, A, 1);

  const pO = useTransform(p, [0.04, 0.1], [1, 0]);
  const hS = useTransform(p, [0, A], [1, desktop ? 0.72 : 0.8]);
  const chO = useTransform(p, [0.08, A], [0, 1]);
  const mapY = useTransform(p, [0, A], ["30vh", "0vh"]);
  const mapS = useTransform(p, [0, A], [0.9, 1]);
  const mapO = useTransform(p, [0, A], [0.35, 1]);
  const bar = useTransform(p, [A, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative -mt-[76px]" style={{ height: "380vh" }} aria-label={a.tag}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        <div className="absolute inset-0 nx-hero-mask" style={{ opacity: 0.4 }} aria-hidden="true">
          <DataField />
        </div>
        <div className="nx-aurora" aria-hidden="true" />

        <div className="absolute inset-0 pt-[88px] lg:pt-[76px]">
          <div className="nx-wrap h-full grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 lg:gap-12 items-center">
            {/* Texto */}
            <div className="relative min-w-0 lg:h-[72vh] flex flex-col justify-center">
              <motion.div style={{ scale: hS, transformOrigin: "0% 0%" }}>
                <div className="nx-eyebrow"><b>{a.tag}</b></div>
                <h1 className="nx-h1 mt-4 !text-[clamp(32px,4.8vw,64px)]">
                  {a.title1} <span className="nx-grad">{a.titleHighlight}</span>
                  {/^[.,;:!?]/.test(a.title2) ? "" : " "}
                  {a.title2}
                </h1>
              </motion.div>
              <div className="relative mt-2 lg:mt-0 h-[150px] lg:h-[200px]">
                <motion.p className="nx-lead absolute inset-x-0 top-0 lg:top-6 !text-[15.5px] sm:!text-[17px]" style={{ opacity: pO }}>{a.p1}</motion.p>
                <motion.div className="absolute inset-0" style={{ opacity: chO }}>
                  {a.highlights.map((h, i) => (
                    <ScrubText key={h.title} p={p} range={seg(i)} first={false} last={i === N - 1} active={active === i}>
                      <div className="font-mono text-[12px] uppercase tracking-[0.08em]" style={{ color: "var(--nx-accent)" }}>
                        {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                      </div>
                      <h2 className="font-semibold text-[clamp(24px,2.6vw,36px)] tracking-[-0.035em] mt-2" style={{ color: "var(--nx-fg)" }}>{h.title}</h2>
                      <p className="nx-body text-[15.5px] mt-2 max-w-[46ch]">{h.desc}</p>
                    </ScrubText>
                  ))}
                </motion.div>
              </div>
              <motion.div className="hidden lg:block mt-2 h-1 w-[min(320px,80%)] rounded-full overflow-hidden" style={{ background: "var(--nx-line)", opacity: chO }}>
                <motion.div className="h-full rounded-full" style={{ width: bar, background: "var(--nx-btn)" }} />
              </motion.div>
            </div>

            {/* Mapa */}
            <motion.div className="nx-panel !rounded-[22px] h-[36vh] lg:h-[62vh] p-3 sm:p-5" style={{ y: mapY, scale: mapS, opacity: mapO }}>
              <RouteMap p={p} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
