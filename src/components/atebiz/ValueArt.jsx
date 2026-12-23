import React from "react";

/* Velocidad, claridad, confianza y seguridad: un gesto animado para cada valor */
const T = [
  { bg: "#D4F25F", ink: "#000" },
  { bg: "#0A3527", ink: "#D4F25F" },
  { bg: "#12B98A", ink: "#000" },
  { bg: "#000", ink: "#D4F25F" },
];
const Speed = ({ ink }) => [22, 48, 74, 100].map((y, i) => <path key={y} d={`M20 ${y}H220`} stroke={ink} strokeWidth="9" strokeLinecap="round" pathLength="1" className="va-dash" style={{ animationDelay: `${i * 0.17}s`, animationDuration: `${1.5 + i * 0.25}s` }} />);
const Clarity = ({ ink }) => Array.from({ length: 27 }).map((_, i) => {
  const c = i % 9, r = Math.floor(i / 9);
  const h = [14, 22, 19, 32, 40, 37, 54, 66, 80][c];
  return <circle key={i} cx={28 + c * 23} cy={112 - (h * (r + 1)) / 3} r="6" fill={ink} className="va-sort" style={{ "--dx": `${((i * 37) % 70) - 35}px`, "--dy": `${((i * 53) % 60) - 40}px`, animationDelay: `${c * 0.05}s` }} />;
});
const Trust = ({ ink }) => (
  <g fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round">
    <g className="va-left"><path d="M118 34H78a28 28 0 0 0 0 56h40" /></g>
    <g className="va-right"><path d="M122 34h40a28 28 0 0 1 0 56h-40" /></g>
    <path d="M92 62h56" className="va-pin" pathLength="1" />
  </g>
);
const Safe = ({ ink }) => (
  <g>
    <path d="M94 62V44a26 26 0 0 1 52 0v18" fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round" className="va-shackle" />
    <rect x="80" y="58" width="80" height="58" rx="14" fill={ink} />
    <circle cx="120" cy="84" r="8" fill="#000" /><path d="M120 86v12" stroke="#000" strokeWidth="6" strokeLinecap="round" />
  </g>
);
const ART = [Speed, Clarity, Trust, Safe];
export function ValueArt({ i }) {
  const Art = ART[i];
  return (
    <div className="rounded-[24px] overflow-hidden" style={{ background: T[i].bg }}>
      <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true"><g transform="translate(0 13)"><Art ink={T[i].ink} /></g></svg>
    </div>
  );
}
