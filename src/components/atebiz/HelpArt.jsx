import React from "react";

/* Seis miniaturas animadas (solo CSS): cierre, pack, IA, reunión, tiempo y respuesta */
const INK = "var(--nx-fg)", ACC = "var(--nx-accent)", LIME = "#D4F25F", SOFT = "var(--nx-line-2)";

const Close = () => (
  <g>
    {Array.from({ length: 21 }).map((_, i) => (
      <g key={i} transform={`translate(${32 + (i % 7) * 26} ${14 + Math.floor(i / 7) * 32})`}>
        <rect width="21" height="26" rx="5" fill="none" stroke={SOFT} strokeWidth="1.5" />
        <rect width="21" height="26" rx="5" fill={i === 4 ? LIME : ACC} className="ha-day" style={{ animationDelay: `${i * 0.12}s`, opacity: i > 4 ? 0 : undefined, animationName: i > 4 ? "none" : undefined }} />
        {i === 4 && <path d="M6 13l4 4 6-8" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" className="ha-day" style={{ animationDelay: ".6s" }} />}
      </g>
    ))}
  </g>
);
const Pack = () => (
  <g>
    {[2, 1, 0].map((i) => (
      <g key={i} className={`ha-slide ha-slide-${i}`}>
        <rect x="62" y="16" width="116" height="76" rx="9" fill="var(--nx-bg)" stroke={INK} strokeWidth="1.6" />
        <path d="M74 31h38" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {[22, 34, 28, 44].map((h, k) => <rect key={k} x={76 + k * 24} y={84 - h * ([1, 0.7, 1.05][i])} width="15" height={h * ([1, 0.7, 1.05][i])} rx="3" fill={k === 3 ? LIME : ACC} stroke={k === 3 ? INK : "none"} strokeWidth="1" />)}
      </g>
    ))}
  </g>
);
const Ai = () => (
  <g>
    <path d="M18 74 C44 70 52 58 74 60 S104 72 122 66 C136 60 140 20 152 20 S168 60 186 52 S210 40 224 36" fill="none" stroke={ACC} strokeWidth="3" strokeLinecap="round" pathLength="1" className="ha-draw" />
    <circle cx="152" cy="20" r="7" fill={LIME} stroke={INK} strokeWidth="1.6" className="ha-pop" />
    <circle cx="152" cy="20" r="7" fill="none" stroke={INK} strokeWidth="1.4" className="ha-ring" />
    <g className="ha-pop"><rect x="42" y="8" width="88" height="28" rx="9" fill={INK} /><path d="M53 18h50M53 26h32" stroke="var(--nx-bg)" strokeWidth="3" strokeLinecap="round" /></g>
  </g>
);
const Meet = () => (
  <g>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(44 ${12 + i * 31})`}>
        <circle cx="12" cy="12" r="11" fill="none" stroke={SOFT} strokeWidth="1.8" />
        <g className="ha-tick" style={{ animationDelay: `${0.3 + i * 0.6}s` }}><circle cx="12" cy="12" r="12" fill={i === 2 ? LIME : ACC} /><path d="M7 12l4 4 7-8" fill="none" stroke={i === 2 ? "#000" : "#fff"} strokeWidth="2.6" strokeLinecap="round" /></g>
        <path d={`M36 12h${[112, 84, 100][i]}`} stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".8" />
      </g>
    ))}
  </g>
);
const Time = () => (
  <g>
    <rect x="22" y="22" width="196" height="24" rx="12" fill="none" stroke={SOFT} strokeWidth="1.6" strokeDasharray="4 5" />
    <rect x="22" y="22" width="196" height="24" rx="12" fill={ACC} className="ha-shrink" />
    <rect x="22" y="62" width="196" height="24" rx="12" fill={LIME} stroke={INK} strokeWidth="1.4" className="ha-grow" />
  </g>
);
const Reply = () => (
  <g>
    <g className="ha-ask"><path d="M30 14h104a12 12 0 0 1 12 12v8a12 12 0 0 1-12 12H46l-14 11V44a12 12 0 0 1-14-10v-8a12 12 0 0 1 12-12z" fill="none" stroke={INK} strokeWidth="1.8" /><path d="M34 30h70" stroke={INK} strokeWidth="4" strokeLinecap="round" /></g>
    <g className="ha-ans"><rect x="104" y="56" width="116" height="40" rx="13" fill={LIME} stroke={INK} strokeWidth="1.4" />{[12, 20, 15, 26].map((h, i) => <rect key={i} x={118 + i * 14} y={88 - h} width="9" height={h} rx="2" fill="#000" />)}<path d="M180 70h26M180 82h16" stroke="#000" strokeWidth="4" strokeLinecap="round" /></g>
  </g>
);
const ART = [Close, Pack, Ai, Meet, Time, Reply];

export default function HelpArt({ i }) {
  const Art = ART[i % ART.length];
  return <svg viewBox="0 0 240 112" className="w-full h-[128px]" style={{ overflow: "visible" }} aria-hidden="true"><Art /></svg>;
}
