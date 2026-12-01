import React, { useRef } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import DataField from "./DataField";
import { ScrubText, useActiveIndex, useStage } from "./morph";

/*
  /velocidad — escena fija:
    0.00–0.14  el titular se encoge y sube hasta quedar como cabecera
    0.14–1.00  una sola cifra gigante se transforma en cada métrica
*/
const A = 0.14;
const N = 4;
const SEG = (1 - A) / N;
const seg = (i) => [A + i * SEG, A + (i + 1) * SEG];
const METRICS = [{ to: 4.2, d: 1, s: "s" }, { to: 0.01, d: 2, s: "%" }, { to: 3, d: 0, s: "x" }, null];

function Figure({ p, i, m, locale }) {
  const [a] = seg(i);
  const spec = METRICS[i];
  const local = useTransform(p, [a - SEG * 0.1, a + SEG * 0.45], [0, 1]);
  const val = useTransform(local, (v) => {
    if (!spec) return m.val;
    const x = Math.max(0, Math.min(1, v));
    // 0,01 % baja desde un error alto; el resto sube
    const n = i === 1 ? 2.4 - x * (2.4 - spec.to) : x * spec.to;
    return n.toLocaleString(locale, { minimumFractionDigits: spec.d, maximumFractionDigits: spec.d }) + spec.s;
  });
  return <motion.span className="nx-grad">{val}</motion.span>;
}

function Ring({ p }) {
  const reduce = useReducedMotion();
  const len = useTransform(p, [A, 1], [0, 1]);
  const rot = useTransform(p, [0, 1], [reduce ? 0 : -90, reduce ? 0 : 200]);
  const o = useTransform(p, [0.06, A], [0, 0.7]);
  return (
    <div className="absolute inset-0 grid place-items-center pt-[14vh] pointer-events-none" aria-hidden="true">
    <motion.svg viewBox="0 0 200 200" className="w-[min(92vw,74vh)] h-[min(92vw,74vh)]" style={{ opacity: o, rotate: rot }}>
      <circle cx="100" cy="100" r="96" fill="none" stroke="var(--nx-line)" strokeWidth="0.6" />
      <motion.circle cx="100" cy="100" r="96" fill="none" stroke="var(--nx-accent)" strokeWidth="1.2" strokeLinecap="round" style={{ pathLength: len }} />
      {[0, 1, 2, 3].map((k) => {
        const ang = (k / 4) * Math.PI * 2;
        return <circle key={k} cx={100 + Math.cos(ang) * 96} cy={100 + Math.sin(ang) * 96} r="1.8" fill="var(--nx-accent)" />;
      })}
    </motion.svg>
    </div>
  );
}

export default function VelocityStage() {
  const { t, lang } = useI18n();
  const v = t.velocity;
  const locale = lang === "en" ? "en-GB" : "es-ES";
  const ref = useRef(null);
  const p = useStage(ref);
  const active = useActiveIndex(p, N, A, 1);

  // El titular se convierte en cabecera
  const hS = useTransform(p, [0, A], [1, 0.5]);
  const hY = useTransform(p, [0, A], ["0vh", "-29vh"]);
  const dO = useTransform(p, [0, 0.06], [1, 0]);
  const stageO = useTransform(p, [0.08, A], [0, 1]);
  const stageS = useTransform(p, [0.05, A], [0.85, 1]);

  return (
    <section ref={ref} className="relative -mt-[76px]" style={{ height: "460vh" }} aria-label={v.tag}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        <div className="absolute inset-0 nx-hero-mask" style={{ opacity: 0.45 }} aria-hidden="true">
          <DataField />
        </div>
        <div className="nx-aurora" aria-hidden="true" />
        <Ring p={p} />

        {/* Titular → cabecera */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center pointer-events-none">
          <motion.div className="nx-wrap text-center" style={{ scale: hS, y: hY }}>
            <div className="nx-eyebrow justify-center"><b>{v.tag}</b></div>
            <h1 className="nx-h1 mx-auto mt-4 max-w-[18ch] !text-[clamp(36px,5.6vw,76px)]">
              {v.title1} <span className="nx-grad">{v.titleHighlight}</span>
              {v.title2}
            </h1>
            <motion.p className="nx-lead mx-auto mt-5 !max-w-[640px]" style={{ opacity: dO }}>{v.desc}</motion.p>
          </motion.div>
        </div>

        {/* Una cifra que se transforma en la siguiente */}
        <motion.div className="absolute inset-0 z-10 flex items-center justify-center pt-[16vh]" style={{ opacity: stageO, scale: stageS }}>
          <div className="relative w-full max-w-[760px] h-[44vh] min-h-[300px] px-4 text-center">
            {v.metrics.map((m, i) => (
              <ScrubText key={m.title} p={p} range={seg(i)} first={i === 0} last={i === N - 1} active={active === i}>
                <div className="font-mono font-medium tracking-[-0.05em] leading-none text-[clamp(84px,15vw,190px)] nx-num">
                  <Figure p={p} i={i} m={m} locale={locale} />
                </div>
                <h2 className="font-semibold text-[clamp(22px,2.4vw,30px)] tracking-[-0.03em] mt-5" style={{ color: "var(--nx-fg)" }}>{m.title}</h2>
                <p className="nx-body text-[15.5px] mt-3 mx-auto max-w-[52ch]">{m.desc}</p>
              </ScrubText>
            ))}
          </div>
        </motion.div>

        {/* Índice */}
        <motion.ol className="absolute z-20 bottom-[6vh] left-1/2 -translate-x-1/2 flex gap-2" style={{ opacity: stageO }} aria-hidden="true">
          {v.metrics.map((m, i) => (
            <li key={m.title} className="h-1.5 rounded-full transition-all duration-500" style={{ width: active === i ? 36 : 12, background: active === i ? "var(--nx-accent)" : "var(--nx-line-2)" }} />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
