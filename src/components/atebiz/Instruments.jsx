import React from "react";
import { clamp01, part, useLive, useLoop } from "./kinetic";

/*
  Cuatro instrumentos, uno por métrica. Heredan el color del bloque (currentColor)
  y usan --ins para el acento.
*/

const TAU = Math.PI * 2;
const pt = (cx, cy, r, turn) => [cx + Math.cos((turn - 0.25) * TAU) * r, cy + Math.sin((turn - 0.25) * TAU) * r];
const f = (n) => n.toFixed(2);

/* Cronómetro: corre 4,2 segundos reales y se para */
export const STOP_MS = 6400;
export function Stopwatch({ v }) {
  const s = Math.min(4.2, (v * STOP_MS) / 1000);
  const turn = s / 6; // esfera de 6 segundos
  const [hx, hy] = pt(100, 104, 62, turn);
  const [tx, ty] = pt(100, 104, -14, turn);
  const [ax, ay] = pt(100, 104, 78, turn);
  const [sx, sy] = pt(100, 104, 78, 0);
  const done = s >= 4.2;
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <rect x="91" y="4" width="18" height="13" rx="4" fill="currentColor" opacity=".9" transform={`translate(0 ${v < 0.02 || done ? 3 : 0})`} />
      <circle cx="100" cy="104" r="88" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="2" />
      {Array.from({ length: 60 }).map((_, i) => {
        const big = i % 10 === 0;
        const [x1, y1] = pt(100, 104, big ? 64 : 70, i / 60);
        const [x2, y2] = pt(100, 104, 74, i / 60);
        return <line key={i} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke={i / 60 <= turn ? "var(--ins)" : "currentColor"} strokeOpacity={i / 60 <= turn ? 1 : big ? 0.7 : 0.3} strokeWidth={big ? 2.6 : 1.4} strokeLinecap="round" />;
      })}
      {turn > 0.002 && <path d={`M${f(sx)} ${f(sy)} A78 78 0 ${turn > 0.5 ? 1 : 0} 1 ${f(ax)} ${f(ay)}`} fill="none" stroke="var(--ins)" strokeWidth="5" strokeLinecap="round" />}
      <line x1={f(tx)} y1={f(ty)} x2={f(hx)} y2={f(hy)} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="104" r="7" fill="var(--ins)" />
      {done && <circle cx="100" cy="104" r={f(88 + part(v, 0.66, 0.8) * 10)} fill="none" stroke="var(--ins)" strokeWidth="2" opacity={f(1 - part(v, 0.66, 0.8))} />}
    </svg>
  );
}

/* Margen de error: el ruido se aplana hasta quedar en la línea */
const NOISE = [0, 0.7, -0.9, 0.5, 1, -0.6, -1, 0.8, 0.3, -0.8, 0.9, -0.4, 0.6, -1, 0.7, 0.2, -0.7, 1, -0.5, 0.4, -0.9, 0.6, 0];
export const ERR_MS = 6000;
export function ErrorLine({ v, wide = false }) {
  const W = wide ? 420 : 320, H = 150, mid = 75;
  const flat = part(v, 0.08, 0.55);
  const pts = NOISE.map((n, i) => {
    const local = clamp01(flat * 1.9 - (i / (NOISE.length - 1)) * 0.9);
    const e = 1 - Math.pow(1 - local, 3);
    return [(i / (NOISE.length - 1)) * W, mid + n * 56 * (1 - e) + Math.sin(v * 40 + i) * 3 * (1 - e)];
  });
  const d = pts.map(([x, y], i) => {
    if (!i) return `M${f(x)} ${f(y)}`;
    const [px, py] = pts[i - 1];
    const m = (px + x) / 2;
    return `C${f(m)} ${f(py)} ${f(m)} ${f(y)} ${f(x)} ${f(y)}`;
  }).join("");
  const band = 62 - flat * 52;
  const scan = part(v, 0.08, 0.55) * W;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" style={{ overflow: "visible" }} aria-hidden="true">
      <rect x="0" y={f(mid - band)} width={W} height={f(band * 2)} rx="8" fill="var(--ins)" opacity=".16" />
      <line x1="0" x2={W} y1={f(mid - band)} y2={f(mid - band)} stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 6" />
      <line x1="0" x2={W} y1={f(mid + band)} y2={f(mid + band)} stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 6" />
      <path d={d} fill="none" stroke="var(--ins)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {flat > 0 && flat < 1 && <line x1={f(scan)} x2={f(scan)} y1="6" y2={H - 6} stroke="currentColor" strokeWidth="1.5" opacity=".6" />}
      <circle cx={W} cy={mid} r={f(5 + Math.max(0, Math.sin(v * 38)) * 3)} fill="var(--ins)" />
    </svg>
  );
}

/* Tres vueltas contra una */
export const RACE_MS = 6600;
export function Race({ v, labels }) {
  const lane = (y, prog, laps, color, label, big) => {
    const total = prog * laps;
    const x = total >= laps ? 1 : total % 1;
    const n = Math.min(laps, Math.floor(total + 0.0001));
    return (
      <g>
        <text x="0" y={y - 20} fontSize="13" fontWeight="600" fill="currentColor" style={{ fontFamily: "var(--font-body)" }}>{label}</text>
        <line x1="8" x2="262" y1={y} y2={y} stroke="currentColor" strokeOpacity=".2" strokeWidth="10" strokeLinecap="round" />
        <line x1="8" x2={f(8 + x * 254)} y1={y} y2={y} stroke={color} strokeWidth="10" strokeLinecap="round" />
        <circle cx={f(8 + x * 254)} cy={y} r={big ? 12 : 9} fill={color} stroke="var(--ins-bg)" strokeWidth="3" />
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${288 + k * 26} ${y - 13})`}>
            <rect width="20" height="26" rx="4" fill={k < n ? color : "none"} stroke="currentColor" strokeOpacity={k < n ? 0 : 0.35} strokeDasharray={k < n ? "0" : "3 3"} />
            {k < n && <path d="M5 9h10M5 14h10M5 19h6" stroke="var(--ins-bg)" strokeWidth="2" strokeLinecap="round" />}
          </g>
        ))}
      </g>
    );
  };
  const q = part(v, 0.03, 0.85);
  return (
    <svg viewBox="0 0 364 140" className="w-full h-full" aria-hidden="true">
      {lane(42, q, 1, "color-mix(in srgb, currentColor 55%, var(--ins-bg))", labels[0], false)}
      {lane(112, q, 3, "var(--ins)", labels[1], true)}
    </svg>
  );
}

/* 24/7: las 24 horas se encienden y los 7 días van pasando, sin parar */
export const DAY_MS = 9000;
export function AllDay({ v, days }) {
  const h = v * 24 * 7;
  const hour = h % 24;
  const day = Math.floor(h / 24);
  const [mx, my] = pt(100, 100, 46, hour / 24);
  return (
    <svg viewBox="0 0 330 200" className="w-full h-full" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => {
        const behind = (hour - i + 24) % 24;
        const glow = Math.max(0.16, 1 - behind / 14);
        const [x1, y1] = pt(100, 100, 66, i / 24);
        const [x2, y2] = pt(100, 100, 66 + 14 + glow * 12, i / 24);
        return <line key={i} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke={behind < 14 ? "var(--ins)" : "currentColor"} strokeOpacity={f(glow)} strokeWidth="7" strokeLinecap="round" />;
      })}
      <circle cx="100" cy="100" r="46" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="1.5" />
      <circle cx={f(mx)} cy={f(my)} r="8" fill="var(--ins)" />
      <text x="100" y="109" textAnchor="middle" fontSize="26" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-heading)", fontVariantNumeric: "tabular-nums" }}>{String(Math.floor(hour)).padStart(2, "0")}h</text>
      {days.map((d, i) => (
        <g key={i} transform={`translate(236 ${16 + i * 26})`}>
          <circle cx="0" cy="0" r={i === day ? 8 : 5} fill={i <= day ? "var(--ins)" : "none"} stroke="currentColor" strokeOpacity={i <= day ? 0 : 0.5} strokeWidth="1.5" />
          <text x="18" y="5" fontSize="14" fontWeight={i === day ? 700 : 500} fill="currentColor" opacity={i <= day ? 1 : 0.6} style={{ fontFamily: "var(--font-body)" }}>{d}</text>
        </g>
      ))}
    </svg>
  );
}

const DAYS = { es: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] };
const LANES = { es: ["Método manual", "Atebiz Reporting"], en: ["Manual method", "Atebiz Reporting"] };
const MS = [STOP_MS, ERR_MS, RACE_MS, DAY_MS];

/* Instrumento i con su cifra viva: children recibe el texto de la cifra */
export function Instrument({ i, lang, wide, children, on }) {
  const [ref, live] = useLive("0px");
  const v = useLoop(MS[i], live && on !== false);
  const locale = lang === "en" ? "en-GB" : "es-ES";
  const num = (n, d) => n.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const figure = [
    () => `${num(Math.min(4.2, (v * STOP_MS) / 1000), 1)}s`,
    () => `${num(2.4 - (1 - Math.pow(1 - part(v, 0.08, 0.6), 3)) * 2.39, 2)}%`,
    () => `${Math.max(1, Math.min(3, Math.floor(part(v, 0.03, 0.85) * 3) + (v < 0.03 ? 1 : 0) || 1))}x`,
    () => "24/7",
  ][i]();
  const draw = [
    <Stopwatch key="0" v={v} />,
    <ErrorLine key="1" v={v} wide={wide} />,
    <Race key="2" v={v} labels={LANES[lang] || LANES.es} />,
    <AllDay key="3" v={v} days={DAYS[lang] || DAYS.es} />,
  ][i];
  return <div ref={ref} className="contents-ref h-full">{children(figure, draw)}</div>;
}
