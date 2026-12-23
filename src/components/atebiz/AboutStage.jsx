import React, { useRef } from "react";
import { motion, useMotionValueEvent, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import DataField from "./DataField";
import { Words } from "./kinetic";
import { DK, DOTS_ES, DOTS_REST, MAD, MAP_H, MAP_W, VLC } from "./map-dots";
import { ScrubText, useActiveIndex, useStage } from "./morph";

/*
  /empresa — escena fija sobre un mapa real de puntos:
    0.00–0.12  el titular da paso al mapa
    0.12–1.00  Valencia → Madrid → Dinamarca (Konsolidator) → 30 años alrededor de la sede
*/
const A = 0.12;
const N = 4;
const SEG = (1 - A) / N;
const seg = (i) => [A + i * SEG, A + (i + 1) * SEG];
const ROUTE = `M${VLC[0]} ${VLC[1]} Q${(VLC[0] + MAD[0]) / 2 + 6} ${Math.min(VLC[1], MAD[1]) - 38} ${MAD[0]} ${MAD[1]}`;
const ROUTE_DK = `M${MAD[0]} ${MAD[1]} Q${MAD[0] + 40} ${(MAD[1] + DK[1]) / 2 - 60} ${DK[0]} ${DK[1]}`;
const HEAD = { fontFamily: "var(--font-heading)" };

function City({ p, at, xy, name, side, big }) {
  const o = useTransform(p, [at, at + 0.05], [0, 1]);
  const s = useTransform(p, [at, at + 0.06], [0, 1]);
  return (
    <g transform={`translate(${xy[0]} ${xy[1]})`}>
      <motion.g style={{ scale: s, opacity: o }}>
        <circle r="9" fill="#D4F25F" opacity=".25" className="nx-city-ping" />
        <circle r={big ? 7 : 4.2} fill="#D4F25F" />
      </motion.g>
      <motion.text x={big ? -15 : side * 4} y={big ? 8 : 20} textAnchor={big ? "end" : "middle"} fontSize={big ? 24 : 13} fontWeight="700" fill="#fff" style={{ ...HEAD, opacity: o }} stroke="#0A3527" strokeWidth="4" paintOrder="stroke">{name}</motion.text>
    </g>
  );
}

function Tick({ p, i }) {
  const a = seg(3)[0] + (i / 30) * SEG * 0.55;
  const o = useTransform(p, [a, a + 0.02], [0, 1]);
  const ang = (i / 30) * Math.PI * 2 - Math.PI / 2;
  const r2 = i % 5 === 4 ? 72 : 65;
  return <motion.line x1={MAD[0] + Math.cos(ang) * 54} y1={MAD[1] + Math.sin(ang) * 54} x2={MAD[0] + Math.cos(ang) * r2} y2={MAD[1] + Math.sin(ang) * r2} stroke="#D4F25F" strokeWidth="3.4" strokeLinecap="round" style={{ opacity: o }} />;
}

function RouteMap({ p, dk }) {
  const len = useTransform(p, [seg(0)[1] - SEG * 0.35, seg(1)[0] + SEG * 0.25], [0, 1]);
  const lenDk = useTransform(p, [seg(1)[1] - SEG * 0.3, seg(2)[0] + SEG * 0.3], [0, 1]);
  const dkO = useTransform(p, [seg(1)[1] - SEG * 0.3, seg(1)[1] - SEG * 0.25], [0, 1]);
  const dkOut = useTransform(p, [seg(2)[1] - SEG * 0.3, seg(2)[1] - SEG * 0.18], [1, 0]);
  // Cámara: Europa → Iberia → vista larga hasta Dinamarca → Madrid
  const cam = [0, A + 0.05, seg(1)[1] - SEG * 0.35, seg(2)[0] + SEG * 0.2, seg(2)[1] - SEG * 0.25, seg(3)[0] + SEG * 0.2, 1];
  const scale = useTransform(p, cam, [1, 2.15, 2.2, 0.86, 0.86, 1.9, 1.85]);
  const stops = (c, size) => {
    const near = size / 2 - (VLC[c] + MAD[c]) / 2;
    const far = size / 2 - (MAD[c] + DK[c]) / 2;
    const home = size / 2 - MAD[c];
    return [0, near, near, far, far, home, home];
  };
  const x = useTransform(p, cam, stops(0, MAP_W));
  const y = useTransform(p, cam, stops(1, MAP_H));
  const tr = useTransform([scale, x, y], ([s, a, b]) => `translate(${MAP_W / 2} ${MAP_H / 2}) scale(${s}) translate(${a - MAP_W / 2} ${b - MAP_H / 2})`);
  // La cámara se escribe en el atributo transform del grupo (coordenadas del propio mapa)
  const g = useRef(null);
  useMotionValueEvent(tr, "change", (v) => g.current?.setAttribute("transform", v));
  const yearsN = useTransform(p, [seg(3)[0], seg(3)[0] + SEG * 0.55], [0, 30]);
  const years = useTransform(yearsN, (v) => `+${Math.round(v)}`);
  const yO = useTransform(p, [seg(3)[0] - 0.01, seg(3)[0] + 0.03], [0, 1]);
  const cO = useTransform(yO, (v) => 1 - v);
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g ref={g}>
        <path d={DOTS_REST} stroke="#2C6A53" strokeWidth="4.2" strokeLinecap="round" />
        <path d={DOTS_ES} stroke="#12B98A" strokeWidth="5" strokeLinecap="round" />
        <motion.path d={ROUTE} fill="none" stroke="#D4F25F" strokeWidth="2.6" strokeLinecap="round" style={{ pathLength: len }} />
        <motion.g style={{ opacity: cO }}>
          <City p={p} at={A - 0.02} xy={VLC} name="Valencia" side={1} />
          <City p={p} at={seg(1)[0]} xy={MAD} name="Madrid" side={-1} />
          <motion.path d={ROUTE_DK} fill="none" stroke="#D4F25F" strokeWidth="3" strokeLinecap="round" style={{ pathLength: lenDk, opacity: dkO }} />
          <motion.g style={{ opacity: dkOut }}><City p={p} at={seg(2)[0]} xy={DK} name={dk} side={-1} big /></motion.g>
        </motion.g>
        <motion.g style={{ opacity: yO }}>
          <circle cx={MAD[0]} cy={MAD[1]} r="47" fill="#0A3527" />
          <motion.text x={MAD[0]} y={MAD[1] + 12} textAnchor="middle" fontSize="38" fontWeight="700" letterSpacing="-1.6" fill="#D4F25F" style={HEAD}>{years}</motion.text>
        </motion.g>
        {Array.from({ length: 30 }).map((_, i) => <Tick key={i} p={p} i={i} />)}
      </g>
    </svg>
  );
}

export default function AboutStage() {
  const { t, lang } = useI18n();
  const a = t.about;
  const ref = useRef(null);
  const p = useStage(ref);
  const active = useActiveIndex(p, N, A, 1);
  const pO = useTransform(p, [0.04, 0.1], [1, 0]);
  const chO = useTransform(p, [0.08, A], [0, 1]);
  const bar = useTransform(p, [A, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative -mt-[76px]" style={{ height: "440vh" }} aria-label={a.tag}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        <div className="absolute inset-0 nx-hero-mask" style={{ opacity: 0.4 }} aria-hidden="true"><DataField /></div>
        <div className="nx-wrap relative h-full pt-[88px] pb-5 lg:pt-[96px] lg:pb-8 grid grid-rows-[auto_minmax(0,1fr)] lg:grid-rows-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-5 lg:gap-12 items-stretch">
          <div className="min-w-0 flex flex-col justify-center">
            <div className="nx-eyebrow"><b>{a.tag}</b></div>
            <Words as="h1" now className="nx-h1 mt-4 !text-[clamp(31px,4.3vw,62px)]" parts={[[a.title1], [a.titleHighlight, true], [a.title2]]} />
            <div className="relative mt-5 lg:mt-8 h-[196px] sm:h-[150px] lg:h-[190px]">
              <motion.p className="nx-lead absolute inset-x-0 top-0 !text-[14.5px] sm:!text-[17px]" style={{ opacity: pO }}>{a.p1}</motion.p>
              <motion.div className="absolute inset-0" style={{ opacity: chO }}>
                {a.highlights.map((h, i) => (
                  <ScrubText key={h.title} p={p} range={seg(i)} first={false} last={i === N - 1} active={active === i}>
                    <h2 className="nx-h2 !text-[clamp(26px,3vw,42px)]">{h.title}</h2>
                    <p className="nx-body text-[16.5px] mt-3 max-w-[44ch]">{h.desc}</p>
                  </ScrubText>
                ))}
              </motion.div>
            </div>
            <motion.div className="hidden lg:block h-1 w-[min(320px,80%)] rounded-full overflow-hidden" style={{ background: "var(--nx-line)", opacity: chO }}>
              <motion.div className="h-full rounded-full" style={{ width: bar, background: "var(--nx-accent)" }} />
            </motion.div>
          </div>
          <div className="relative min-h-0 rounded-[28px] overflow-hidden" style={{ background: "#0A3527" }}><div className="absolute inset-0"><RouteMap p={p} dk={lang === "en" ? "Denmark" : "Dinamarca"} /></div></div>
        </div>
      </div>
    </section>
  );
}
