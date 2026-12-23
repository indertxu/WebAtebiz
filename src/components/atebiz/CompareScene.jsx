import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { Check, FileSpreadsheet, Mail, Presentation } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { AtebizAppIcon } from "./Brand";
import { ACCENT } from "./Minis";
import { Words } from "./kinetic";
import { useMedia, useStage } from "./morph";

/*
  "Los pasos que desaparecen": cada tarea manual es una hoja de papel.
  Con el scroll, el corte del logo la parte en dos, Atebiz se la traga
  y al otro lado sale la tarea resuelta. El contador baja hasta cero.
*/

const REST = [-5, 4, -2.5, 6, -4, 3, -6, 2];
const KEY = {
  "Atebiz Data": "next-data",
  "Atebiz Reporting": "next-reporting",
  "Atebiz Planning": "atebiz-planning",
  "Atebiz Management": "next-management",
  "Atebiz IFRS": "atebiz-ifrs",
};
const ICONS = [FileSpreadsheet, FileSpreadsheet, FileSpreadsheet, FileSpreadsheet, Presentation, Mail, FileSpreadsheet, FileSpreadsheet];
const UP = "polygon(-10% -10%, 110% -10%, 110% 39%, -10% 61%)";
const DOWN = "polygon(-10% 61%, 110% 39%, 110% 110%, -10% 110%)";

function Sheet({ row, i, label }) {
  const Icon = ICONS[i % ICONS.length];
  return (
    <div className="nx-sheet w-full h-full flex flex-col">
      <div className="flex items-center gap-2 px-4 py-2.5 text-[12px] font-semibold" style={{ borderBottom: "1px solid #E3E6DF", color: "#5B615B" }}>
        <Icon size={15} /> {label}
        <span className="ml-auto flex gap-1">{[0, 1, 2].map((k) => <i key={k} className="w-2 h-2 rounded-full" style={{ background: "#D9DDD4" }} />)}</span>
      </div>
      <div className="px-4 pt-3 sm:pt-4">
        <div className="text-[17px] sm:text-[21px] font-bold leading-[1.15] tracking-[-0.03em]" style={{ fontFamily: "var(--font-heading)", color: "#000" }}>{row.task}</div>
        <div className="text-[13px] sm:text-[14.5px] mt-1.5 leading-snug" style={{ color: "#555B55" }}>{row.before}</div>
      </div>
      <div className="nx-sheet-cells mt-auto" aria-hidden="true" />
    </div>
  );
}

function Paper({ k, i, n, row, label, dist, down }) {
  const t = useTransform(k, (v) => Math.max(0, Math.min(1, v - i)));
  const depth = useTransform(k, (v) => Math.max(0, i - Math.max(0, v))); // cuántas hojas tiene encima
  const cut = useTransform(t, [0.06, 0.32], [0, 1]);
  const cutClip = useTransform(cut, (v) => `inset(-20% ${108 - v * 118}% -20% -10%)`);
  const cutO = useTransform(t, [0.04, 0.08, 0.5, 0.6], [0, 1, 1, 0]);
  const split = useTransform(t, [0.3, 0.52], [0, 14]);
  const upY = useTransform(split, (v) => -v);
  const upX = useTransform(split, (v) => v * 0.6);
  const dnX = useTransform(split, (v) => -v * 0.6);
  const move = useTransform(t, [0.42, 0.86], [0, dist]);
  const scale = useTransform([t, depth], ([a, d]) => (a > 0.42 ? 1 - Math.min(1, (a - 0.42) / 0.44) * 0.92 : 1 - Math.min(4, d) * 0.035));
  const rest = useTransform([t, depth], ([a, d]) => REST[i % REST.length] * (a > 0 ? 1 - a : 1) * (d > 0.5 ? 1 : 0.35));
  const lift = useTransform(depth, (d) => Math.min(4, d) * (down ? -7 : -11));
  const opacity = useTransform([t, depth], ([a, d]) => (a > 0.8 ? 1 - (a - 0.8) / 0.08 : d > 4.2 ? 0 : 1));
  return (
    <motion.div
      className="absolute inset-0 m-auto w-[min(380px,92%)] h-[184px] sm:h-[250px]"
      style={{ zIndex: n - i, x: down ? 0 : move, y: down ? move : lift, scale, rotate: rest, opacity }}
    >
      <motion.div className="absolute inset-0" style={{ clipPath: UP, y: upY, x: upX }}><Sheet row={row} i={i} label={label} /></motion.div>
      <motion.div className="absolute inset-0" style={{ clipPath: DOWN, y: split, x: dnX }} aria-hidden="true"><Sheet row={row} i={i} label={label} /></motion.div>
      <motion.div className="absolute inset-0" style={{ clipPath: cutClip, opacity: cutO }} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full" style={{ overflow: "visible" }}>
          <path d="M-8 60.9 L108 39.1" stroke="#12B98A" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

function Result({ k, i, row }) {
  const a = ACCENT[KEY[row.product]];
  const o = useTransform(k, [i + 0.82, i + 1], [0, 1]);
  const x = useTransform(k, [i + 0.82, i + 1.05], [-46, 0]);
  const skewX = useTransform(k, [i + 0.82, i + 1.05], [-12, 0]);
  const ghost = useTransform(o, (v) => 1 - v);
  return (
    <li className="relative h-[48px] lg:h-[52px]">
      <motion.div className="absolute inset-x-0 inset-y-[3px] rounded-[13px]" style={{ opacity: ghost, border: "1.5px dashed var(--nx-line-2)" }} aria-hidden="true" />
      <motion.div className="absolute inset-x-0 inset-y-[3px] rounded-[13px] flex items-center gap-3 pl-3 pr-2.5" style={{ opacity: o, x, skewX, background: "var(--nx-card)", border: "1px solid var(--nx-line)" }}>
        <span className="w-6 h-6 rounded-full grid place-items-center shrink-0" style={{ background: a.c, color: "#06140D" }}><Check size={14} strokeWidth={3} /></span>
        <span className="min-w-0 flex-1 text-[12.5px] sm:text-[14px] font-medium leading-[1.25]" style={{ color: "var(--nx-fg)" }}>{row.after}</span>
        <span className="hidden sm:inline text-[12px] font-semibold whitespace-nowrap rounded-full px-2.5 py-1" style={{ background: `color-mix(in srgb, ${a.c} 20%, transparent)`, color: "var(--nx-fg)" }}>{row.product.replace("Atebiz ", "")}</span>
      </motion.div>
    </li>
  );
}

function Machine({ k, n }) {
  const ring = useTransform(k, [0, n], [0, 1]);
  // Un latido cada vez que entra una hoja
  const scale = useTransform(k, (v) => {
    const f = v - Math.floor(v);
    return v > 0 && v < n && f > 0.7 ? 1 + 0.14 * Math.sin(((f - 0.7) / 0.3) * Math.PI) : 1;
  });
  return (
    <div className="relative grid place-items-center z-20">
      <svg viewBox="0 0 120 120" className="absolute w-[104px] h-[104px] lg:w-[158px] lg:h-[158px] -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r="55" fill="none" stroke="var(--nx-line)" strokeWidth="3" />
        <motion.circle cx="60" cy="60" r="55" fill="none" stroke="var(--nx-accent)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: ring }} />
      </svg>
      <motion.div className="w-[68px] h-[68px] lg:w-[104px] lg:h-[104px]" style={{ scale }}>
        <AtebizAppIcon size="100%" />
      </motion.div>
    </div>
  );
}

function StaticCompare({ c }) {
  return (
    <ul className="mt-8 grid gap-2.5">
      {c.rows.map((r) => (
        <li key={r.task} className="nx-card p-4 grid sm:grid-cols-3 gap-2 text-[14.5px]">
          <b style={{ color: "var(--nx-fg)" }}>{r.task}</b>
          <span className="line-through" style={{ color: "var(--nx-fg-3)" }}>{r.before}</span>
          <span style={{ color: "var(--nx-fg)" }}>{r.after}</span>
        </li>
      ))}
    </ul>
  );
}

export function Compare() {
  const { t, lang } = useI18n();
  const c = t.home.compare;
  const en = lang === "en";
  const n = c.rows.length;
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");
  const ref = useRef(null);
  const deck = useRef(null);
  const p = useStage(ref);
  const k = useTransform(p, [0.02, 0.94], [0, n + 0.05]);
  const [dist, setDist] = useState(300);
  useEffect(() => {
    const el = deck.current;
    if (!el) return;
    const on = () => setDist(desktop ? el.offsetWidth / 2 + 98 : el.offsetHeight / 2 + 40);
    on();
    const ro = new ResizeObserver(on);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktop]);
  const left = useTransform(k, (v) => String(Math.max(0, n - Math.floor(Math.max(0, v) + 0.18))));
  // En móvil caben 4 filas: la lista avanza de fila en fila, nunca se queda a medias
  const listY = useTransform(k, (v) => {
    if (desktop) return 0;
    const m = Math.max(0, Math.min(n - 4, v - 3.4));
    const f = m - Math.floor(m);
    const e = f < 0.7 ? 0 : (f - 0.7) / 0.3;
    return -(Math.floor(m) + e * e * (3 - 2 * e)) * 48;
  });
  const words = c.title.split(" ");

  const head = (
    <div className="flex items-end justify-between gap-6">
      <div className="min-w-0">
        <div className="nx-eyebrow"><b>{c.tag}</b></div>
        <Words className="nx-h2 mt-3 sm:mt-4" parts={[[words.slice(0, -1).join(" ")], [words.slice(-1)[0], true]]} />
      </div>
      {!reduce && (
        <div className="shrink-0 text-right">
          <motion.div className="nx-num font-bold leading-[1.05] tracking-[-0.05em] text-[54px] sm:text-[92px]" style={{ fontFamily: "var(--font-heading)", color: "var(--nx-fg)" }}>{left}</motion.div>
          <div className="text-[12.5px] sm:text-[14px] font-medium" style={{ color: "var(--nx-fg-2)" }}>{en ? "manual steps left" : "pasos a mano"}</div>
        </div>
      )}
    </div>
  );

  if (reduce) {
    return (
      <section id="antes-despues" className="relative nx-scene"><div className="nx-wrap">{head}<StaticCompare c={c} /></div></section>
    );
  }

  return (
    <section id="antes-despues" ref={ref} className="relative" style={{ height: `${100 + n * 42}vh` }}>
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center pt-[76px] pb-[84px] nx-clip-x">
        <div className="nx-wrap w-full">
          {head}
          <div className="mt-4 lg:mt-8 grid lg:grid-cols-[minmax(0,1fr)_196px_minmax(0,1.12fr)] items-center">
            <div ref={deck} className="relative h-[222px] sm:h-[290px] lg:h-[420px]">
              {c.rows.map((r, i) => (
                <Paper key={r.task} k={k} i={i} n={n} row={r} label={c.toggleOff} dist={dist} down={!desktop} />
              ))}
            </div>
            <div className="relative h-[96px] lg:h-full grid place-items-center">
              <span className="hidden lg:block absolute inset-x-0 top-1/2 h-px" style={{ background: "var(--nx-line-2)" }} aria-hidden="true" />
              <Machine k={k} n={n} />
            </div>
            <div className="mt-4 lg:mt-0 h-[192px] lg:h-auto overflow-hidden lg:overflow-visible">
              <motion.ul style={{ y: listY }}>
                {c.rows.map((r, i) => <Result key={r.task} k={k} i={i} row={r} />)}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
