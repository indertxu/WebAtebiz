import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity, ArrowLeftRight, BarChart3, Briefcase, CalendarDays, Check, FileText, Gauge, Home, Layers, LifeBuoy, LineChart, Plug, Radio, Scale, Send, Settings, TrendingUp, Users,
} from "lucide-react";
import { CountUp, EASE, GrowBar, LiveNumber } from "./fx";

/* ---------- Marco de aplicación, como la app real ---------- */

const SIDEBAR = {
  "next-reporting": [Home, BarChart3, LineChart, Layers, FileText, Settings],
  "next-data": [Home, Plug, Scale, Radio, Activity, Send],
  "next-management": [Home, Users, Briefcase, CalendarDays, LifeBuoy, Settings],
  "atebiz-ifrs": [Home, FileText, Scale, Layers, BarChart3, Settings],
  "atebiz-planning": [Home, LineChart, Layers, Users, TrendingUp, Settings],
};

export function AppFrame({ product, crumbs, right, children, className = "" }) {
  const icons = SIDEBAR[product] || SIDEBAR["next-reporting"];
  const title = crumbs[crumbs.length - 1];
  const ctx = crumbs.slice(0, -1).join(" · ");
  return (
    <div className={`flex min-w-0 h-full gap-3 p-3 ${className}`}>
      <aside className="hidden sm:flex flex-col items-center gap-1.5 py-3 px-1.5 shrink-0 rounded-[18px]" style={{ background: "rgba(255,255,255,.7)", boxShadow: "0 0 0 1px rgba(15,42,30,.05)" }} aria-hidden="true">
        <img src="/logo.png" alt="" width="26" height="26" className="mb-2" />
        {icons.map((Icon, i) => (
          <span
            key={i}
            className="w-9 h-9 grid place-items-center rounded-[11px]"
            style={i === 0 ? { background: "#0E3B26", color: "#fff", boxShadow: "0 6px 14px -6px rgba(14,59,38,.7)" } : { color: "#5E7568" }}
          >
            <Icon size={16} />
          </span>
        ))}
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-3 px-1 pt-1 pb-3 min-w-0">
          <span className="text-[clamp(18px,2vw,26px)] font-medium tracking-[-0.03em] truncate" style={{ color: "var(--nx-panel-fg)" }}>{title}</span>
          {ctx && (
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] whitespace-nowrap" style={{ background: "rgba(255,255,255,.85)", color: "var(--nx-panel-fg-2)", boxShadow: "0 0 0 1px rgba(15,42,30,.06)" }}>
              <i className="w-1.5 h-1.5 rounded-full" style={{ background: "#3FB65C" }} />
              {ctx}
            </span>
          )}
          <span className="ml-auto flex items-center gap-1.5">{right}</span>
        </div>
        <div className="flex-1 min-h-0">{children}</div>
      </div>
    </div>
  );
}

function Kpi({ label, value, d = 1, suffix = " M €", delta, down = false, locale, delay = 0 }) {
  return (
    <div className="nx-pb !p-3 sm:!p-3.5 min-w-0">
      <div className="nx-lbl truncate">{label}</div>
      <div className="nx-big !text-[clamp(16px,1.7vw,22px)] mt-1.5 whitespace-nowrap">
        <CountUp to={value} decimals={d} suffix={suffix} locale={locale} duration={1.6} />
      </div>
      <motion.span
        className={`nx-chip mt-2 ${down ? "nx-chip-amber" : ""}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 + delay, duration: 0.4 }}
      >
        {down ? "▼" : "▲"} {delta}
      </motion.span>
    </div>
  );
}

/* Gráfico de área de 12 meses con dos series */
function AreaChart({ a, b, months, height = 170 }) {
  const reduce = useReducedMotion();
  const w = 600;
  const max = Math.max(...a, ...b) * 1.08;
  const min = Math.min(...a, ...b) * 0.9;
  const pt = (arr) => arr.map((v, i) => [(i / (arr.length - 1)) * w, height - ((v - min) / (max - min)) * height]);
  const path = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const pa = pt(a);
  const pb = pt(b);
  const last = pa[pa.length - 1];
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }} aria-hidden="true">
        {[0.25, 0.5, 0.75].map((y) => (
          <line key={y} x1="0" x2={w} y1={height * y} y2={height * y} stroke="rgba(15,42,30,.07)" />
        ))}
        <motion.path
          d={`${path(pa)} L${w},${height} L0,${height} Z`}
          fill="url(#nrArea)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        />
        <defs>
          <linearGradient id="nrArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5DBB63" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5DBB63" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={path(pb)}
          fill="none"
          stroke="#A9BDB2"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.path
          d={path(pa)}
          fill="none"
          stroke="#2F9E4F"
          strokeWidth="2.4"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
        />
        {!reduce && (
          <circle cx={last[0] - 4} cy={last[1]} r="5" fill="#2F9E4F" opacity="0.35">
            <animate attributeName="r" values="5;14;5" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values=".35;0;.35" dur="2s" repeatCount="indefinite" />
          </circle>
        )}
        <motion.circle
          cx={last[0] - 4}
          cy={last[1]}
          r="5"
          fill="#2F9E4F"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: "spring", stiffness: 380, damping: 14 }}
        />
      </svg>
      <div className="grid grid-cols-12 mt-1.5 font-mono text-[9.5px] sm:text-[10px]" style={{ color: "var(--nx-panel-fg-3)" }}>
        {months.map((m) => (
          <span key={m} className="text-center">{m}</span>
        ))}
      </div>
    </div>
  );
}

const MONTHS = {
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/* ---------- Atebiz Reporting · el mes del grupo ---------- */

export function ReportingScreen({ lang = "es" }) {
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const L = en
    ? { home: "Home", rev: "Revenue", net: "Net result", chart: "Revenue · 12 months", contrib: "Contribution by company", period: "Dec 2025" }
    : { home: "Inicio", rev: "Ingresos", net: "Resultado neto", chart: "Ingresos · 12 meses", contrib: "Aportación por sociedad", period: "dic 2025" };
  const companies = [["Norvia Iberia", 38], ["Norvia UK", 27], ["Norvia Inc.", 19], ["Norvia DK", 11], ["Norvia Holding", 5]];
  return (
    <AppFrame
      product="next-reporting"
      crumbs={["Grupo Norvia", L.home]}
      right={
        <>
          <span className="nx-chip nx-chip-dim">{L.period}</span>
          <span className="nx-chip nx-chip-dim hidden md:inline-flex">Consolidado</span>
          <span className="nx-chip nx-chip-dim hidden md:inline-flex">EUR</span>
        </>
      }
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <Kpi label={L.rev} value={67.9} delta="8,6 %" locale={locale} />
        <Kpi label="EBITDA" value={12.7} delta="13,0 %" locale={locale} delay={0.08} />
        <Kpi label="EBIT" value={8.9} delta="9,4 %" locale={locale} delay={0.16} />
        <Kpi label={L.net} value={6.1} delta="2,1 %" down locale={locale} delay={0.24} />
      </div>
      <div className="grid md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-2.5 mt-2.5">
        <div className="nx-pb">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[13px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.chart}</span>
            <span className="flex items-center gap-3 font-mono text-[10.5px]" style={{ color: "var(--nx-panel-fg-3)" }}>
              <span className="flex items-center gap-1.5"><i className="w-3 h-0.5 rounded" style={{ background: "#2F9E4F" }} />2025</span>
              <span className="flex items-center gap-1.5"><i className="w-3 h-0.5 rounded" style={{ background: "#A9BDB2" }} />2024</span>
            </span>
          </div>
          <AreaChart
            a={[4.9, 5.1, 5.0, 5.4, 5.3, 5.6, 5.5, 5.8, 5.7, 6.2, 6.5, 6.89]}
            b={[4.6, 4.7, 4.8, 4.9, 5.0, 5.1, 5.0, 5.3, 5.2, 5.5, 5.7, 6.1]}
            months={MONTHS[en ? "en" : "es"]}
          />
        </div>
        <div className="nx-pb grid gap-2.5 content-start">
          <span className="text-[13px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.contrib}</span>
          {companies.map(([n, v], i) => (
            <div key={n} className="grid gap-1">
              <div className="flex justify-between text-[12px]" style={{ color: "var(--nx-panel-fg-2)" }}>
                <span className="truncate">{n}</span>
                <span className="font-mono" style={{ color: "var(--nx-panel-fg)" }}>{v} %</span>
              </div>
              <GrowBar pct={(v / 40) * 100} delay={0.4 + i * 0.1} />
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

/* ---------- Atebiz Data · inicio (como la app real, con un grupo inventado) ---------- */

function CardHead({ icon: Icon, title, right }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      {Icon && (
        <span className="nx-app-ico">
          <Icon size={15} />
        </span>
      )}
      <span className="text-[14px] font-semibold tracking-[-0.01em] truncate" style={{ color: "var(--nx-panel-fg)" }}>{title}</span>
      {right && <span className="ml-auto flex items-center gap-1.5 shrink-0">{right}</span>}
    </div>
  );
}

/* Filas cargadas: curva suave con un pico y su etiqueta */
function LoadChart({ tip }) {
  const reduce = useReducedMotion();
  const w = 400;
  const h = 110;
  const ys = [96, 95, 94, 95, 93, 90, 84, 70, 30, 12, 46, 82, 90, 88];
  const pts = ys.map((y, i) => [(i / (ys.length - 1)) * w, y]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  const peak = pts[9];
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full" style={{ height: h }} aria-hidden="true">
        <defs>
          <linearGradient id="ndLoad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5DBB63" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#5DBB63" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.3, 0.6].map((y) => (
          <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="rgba(15,42,30,.07)" />
        ))}
        <line x1={peak[0]} x2={peak[0]} y1={peak[1]} y2={h} stroke="#2F9E4F" strokeDasharray="2 3" opacity="0.5" />
        <motion.path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#ndLoad)" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }} />
        <motion.path d={d} fill="none" stroke="#1E7A3A" strokeWidth="2.4" vectorEffect="non-scaling-stroke" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: EASE }} />
        {!reduce && (
          <circle r="3.5" fill="#9BDB5E" stroke="#1E7A3A" strokeWidth="1.5">
            <animateMotion dur="5s" begin="1.6s" repeatCount="indefinite" path={d} />
          </circle>
        )}
      </svg>
      <motion.span
        className="absolute w-3 h-3 rounded-full -ml-1.5 -mt-1.5 nx-ping"
        style={{ left: `${(peak[0] / w) * 100}%`, top: peak[1], background: "#fff", border: "2.5px solid #1E7A3A" }}
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.3, type: "spring", stiffness: 380, damping: 14 }}
      />
      <motion.span
        className="absolute -translate-x-1/2 -translate-y-full -mt-3 rounded-[8px] px-2 py-1 font-mono text-[10.5px] whitespace-nowrap"
        style={{ left: `${(peak[0] / w) * 100}%`, top: peak[1], background: "#0E3B26", color: "#C8F07A" }}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.4 }}
      >
        {tip}
      </motion.span>
    </div>
  );
}

/* Red de parejas intercompañía */
const NET = [
  ["IBE", 150, 16], ["UK", 236, 38], ["MEX", 262, 86], ["RET", 230, 132], ["DK", 150, 152], ["INC", 70, 132], ["LOG", 38, 86], ["HOLD", 64, 38],
];
function ICNetwork() {
  const reduce = useReducedMotion();
  const lines = [];
  for (let i = 0; i < NET.length; i++) for (let j = i + 1; j < NET.length; j++) if ((i + j) % 3 !== 1) lines.push([i, j]);
  return (
    <svg viewBox="0 0 300 170" className="w-full h-full" aria-hidden="true">
      {lines.map(([i, j], k) => (
        <motion.line
          key={k}
          x1={NET[i][1]} y1={NET[i][2]} x2={NET[j][1]} y2={NET[j][2]}
          stroke="#9BB8A4" strokeWidth="0.8"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ delay: 0.2 + k * 0.02, duration: 0.6 }}
        />
      ))}
      {!reduce &&
        [[7, 2], [6, 3], [5, 1], [4, 0], [2, 5]].map(([i, j], k) => (
          <circle key={k} r="2.6" fill="#3FA24F">
            <animateMotion dur={`${2.2 + k * 0.4}s`} begin={`${k * 0.5}s`} repeatCount="indefinite" path={`M${NET[i][1]} ${NET[i][2]} L${NET[j][1]} ${NET[j][2]}`} />
          </circle>
        ))}
      <line x1={NET[0][1]} y1={NET[0][2]} x2={NET[1][1]} y2={NET[1][2]} stroke="#E5484D" strokeWidth="2.4" className="nx-flow-line" />
      <rect x="168" y="17" width="42" height="15" rx="7.5" fill="#FDE2E2" />
      <text x="189" y="28" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#C42B31" fontFamily="var(--font-mono)">21,0k</text>
      {NET.map(([c, x, y], i) => (
        <g key={c}>
          <rect x={x - 18} y={y - 9} width="36" height="18" rx="9" fill="#fff" stroke={i < 2 ? "#E5484D" : "#B9CDBF"} strokeWidth={i < 2 ? 1.6 : 1} />
          <text x={x} y={y + 3.2} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0F2A1E" fontFamily="var(--font-mono)">{c}</text>
        </g>
      ))}
    </svg>
  );
}

function CloseSteps({ L }) {
  const st = [
    { n: L.s1, s: L.done, k: "ok" },
    { n: L.s2, s: L.done, k: "ok" },
    { n: L.s3, s: L.now, k: "now", v: 3 },
    { n: L.s4, s: L.next, k: "next", v: 4 },
  ];
  return (
    <div className="relative grid grid-cols-4 items-start h-full content-center">
      <span className="absolute left-[12.5%] right-[12.5%] top-[calc(50%-26px)] h-[2px]" style={{ background: "linear-gradient(90deg,#8FD16A 0 66%, #DDE7DF 66%)" }} />
      {st.map((x, i) => (
        <motion.div key={x.n} className="relative grid justify-items-center text-center gap-1.5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12 }}>
          <span
            className="w-[46px] h-[46px] rounded-full grid place-items-center font-semibold text-[16px]"
            style={
              x.k === "ok"
                ? { background: "radial-gradient(circle at 35% 30%, #D9F7A6, #8FD16A)", color: "#1E7A3A", boxShadow: "0 8px 18px -8px rgba(47,158,79,.7)" }
                : x.k === "now"
                ? { background: "#fff", color: "#0F2A1E", boxShadow: "0 0 0 3px #E5484D, 0 0 0 9px rgba(229,72,77,.12)", animation: "nx-blink 1.8s ease-in-out infinite" }
                : { background: "#fff", color: "#0F2A1E", boxShadow: "0 0 0 3px #E4EDE6" }
            }
          >
            {x.k === "ok" ? <Check size={18} /> : x.v}
          </span>
          <span className="text-[12.5px] font-semibold mt-1" style={{ color: "var(--nx-panel-fg)" }}>{x.n}</span>
          <span className="text-[11px]" style={{ color: x.k === "now" ? "#E5484D" : "var(--nx-panel-fg-3)" }}>{x.s}</span>
        </motion.div>
      ))}
    </div>
  );
}

function UsageGauge({ pct, label }) {
  const reduce = useReducedMotion();
  const r = 62;
  const c = Math.PI * r;
  return (
    <div className="relative grid place-items-center">
      <svg viewBox="0 0 160 92" className="w-[78%]" aria-hidden="true">
        <path d={`M18 84 A${r} ${r} 0 0 1 142 84`} fill="none" stroke="#E4EDE6" strokeWidth="12" strokeLinecap="round" />
        <motion.path
          d={`M18 84 A${r} ${r} 0 0 1 142 84`}
          fill="none" stroke="#3FA24F" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={c}
          initial={reduce ? false : { strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct / 100) }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
        />
        <circle cx="80" cy="22" r="6" fill="#fff" stroke="#F2763A" strokeWidth="3" />
      </svg>
      <div className="absolute bottom-0 text-center">
        <div className="text-[28px] font-medium tracking-[-0.04em] leading-none" style={{ color: "var(--nx-panel-fg)" }}>
          <CountUp to={pct} duration={1.4} suffix=" %" />
        </div>
        <div className="text-[10.5px] mt-1" style={{ color: "var(--nx-panel-fg-3)" }}>{label}</div>
      </div>
    </div>
  );
}

export function DataScreen({ lang = "es" }) {
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const L = en
    ? {
        hello: "Good morning, Laura", date: "Tue 8 Dec · Week 50", close: "November close", days: "working days left · deadline Mon, 21 Dec", past: "26 of 36 working days gone",
        rows: "Rows loaded", rowsSub: "Last load 2 h ago · Grupo Norvia", delta: "↗ +18 % vs previous", erp: "ERPs", files: "Operational systems", tip: "3.2M · Wed, 2 Dec", d14: "14 days", d30: "30 days",
        needs: "Needs you", needsSub: "1 to review · 1 heads-up", n1: "1 intercompany pair doesn't match", n1s: "Controller · to review", n1b: "See detail", n2: "Mapping pending · Norvia México", n2s: "Accounts · heads-up", n2b: "Review", ok: "Connectors: nothing pending",
        ic: "Intercompany", icChip: "1 pair off", icOk: "21 of 22 pairs match", icDiff: "difference in 1 pair",
        path: "Road to close", pathChip: "2 of 4 done", s1: "Sources", s2: "Accounts", s3: "Intercompany", s4: "Deadline", done: "Done", now: "In progress", next: "Up next",
        lim: "Limits · Dec", limChip: "Within limits", use: "of usage limit", eom: "End of month ≈ 61 %", alert: "Alert 80 %",
      }
    : {
        hello: "Buenos días, Laura", date: "mar 8 diciembre · Semana 50", close: "Cierre de noviembre", days: "días hábiles quedan · fecha límite lun, 21 dic", past: "26 de 36 días hábiles pasados",
        rows: "Filas cargadas", rowsSub: "Última carga hace 2 h · Grupo Norvia", delta: "↗ +18 % frente al anterior", erp: "ERPs", files: "Sistemas operativos", tip: "3,2M · mié, 2 dic", d14: "14 días", d30: "30 días",
        needs: "Te necesita", needsSub: "1 por revisar · 1 aviso", n1: "1 pareja intercompañía no cuadra", n1s: "Controller · por revisar", n1b: "Ver el detalle", n2: "Mapeo pendiente · Norvia México", n2s: "Cuentas · aviso", n2b: "Revisar", ok: "Conectores: nada pendiente",
        ic: "Intercompañía", icChip: "1 pareja de diferencia", icOk: "21 de 22 parejas cuadran", icDiff: "de diferencia en 1 pareja",
        path: "Camino al cierre", pathChip: "2 de 4 hechos", s1: "Fuentes", s2: "Cuentas", s3: "Intercompañía", s4: "Fecha límite", done: "Hecho", now: "En curso", next: "Lo siguiente",
        lim: "Límites · dic", limChip: "Dentro de los límites", use: "del límite de uso", eom: "Fin de mes ≈ 61 %", alert: "Alerta 80 %",
      };
  const ticks = Array.from({ length: 36 });
  return (
    <AppFrame product="next-data" crumbs={[L.date, L.hello]}>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)_minmax(0,1fr)] grid-rows-2 gap-3 h-full">
        {/* Cierre */}
        <div className="nx-app-hero p-4 flex flex-col min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold" style={{ color: "#0E3B26" }}>{L.close}</span>
            <span className="w-7 h-7 rounded-full grid place-items-center text-[13px]" style={{ background: "rgba(255,255,255,.35)", color: "#0E3B26" }}>↗</span>
          </div>
          <div className="mt-auto text-[clamp(48px,6vw,84px)] font-medium leading-none tracking-[-0.05em]"><CountUp to={9} duration={1.2} /></div>
          <div className="text-[11.5px] mt-2 opacity-90">{L.days}</div>
          <div className="flex items-end gap-[2px] h-7 mt-3">
            {ticks.map((_, i) => (
              <motion.i
                key={i}
                className={`flex-1 rounded-[2px] ${i === 25 ? "nx-blink" : ""}`}
                style={{ background: i < 26 ? "rgba(255,255,255,.92)" : i === 35 ? "#0E3B26" : "rgba(255,255,255,.35)", height: i === 25 ? "100%" : i === 35 ? "100%" : "62%" }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.2 + i * 0.015 }}
              />
            ))}
          </div>
          <div className="text-[10px] mt-1.5 opacity-85 truncate">{L.past}</div>
        </div>

        {/* Filas cargadas */}
        <div className="nx-pb !p-4 flex flex-col min-w-0">
          <div className="flex items-start gap-3">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.rows}</div>
              <div className="text-[11px] truncate" style={{ color: "var(--nx-panel-fg-3)" }}>{L.rowsSub}</div>
            </div>
            <span className="ml-auto inline-flex rounded-full p-0.5 text-[10.5px] font-semibold" style={{ background: "#EEF3EC" }}>
              <span className="rounded-full px-2.5 py-1" style={{ background: "#0E3B26", color: "#fff" }}>{L.d14}</span>
              <span className="px-2.5 py-1" style={{ color: "var(--nx-panel-fg-2)" }}>{L.d30}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1.5 flex-wrap">
            <span className="text-[clamp(30px,3.6vw,46px)] font-medium tracking-[-0.045em] leading-none" style={{ color: "var(--nx-panel-fg)" }}>
              <LiveNumber start={12.4} step={[0.002, 0.009]} every={420} decimals={2} suffix="M" locale={locale} />
            </span>
            <span className="nx-chip">{L.delta}</span>
            <span className="ml-auto hidden md:flex items-center gap-3 text-[11px]" style={{ color: "var(--nx-panel-fg-3)" }}>
              <span><i className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: "#3FB65C" }} /><b className="text-[13px]" style={{ color: "var(--nx-panel-fg)" }}>8,1M</b> {L.erp}</span>
              <span><i className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: "#2563EB" }} /><b className="text-[13px]" style={{ color: "var(--nx-panel-fg)" }}>4,3M</b> {L.files}</span>
            </span>
          </div>
          <div className="mt-auto pt-2"><LoadChart tip={L.tip} /></div>
        </div>

        {/* Te necesita */}
        <div className="nx-pb !p-4 flex flex-col gap-2 min-w-0">
          <div className="flex items-start">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.needs}</div>
              <div className="text-[11px]" style={{ color: "var(--nx-panel-fg-3)" }}>{L.needsSub}</div>
            </div>
            <span className="ml-auto text-[30px] font-medium leading-none" style={{ color: "var(--nx-panel-fg)" }}>2</span>
          </div>
          {[[L.n1, L.n1s, L.n1b, "#FFF1E7", "#F2763A"], [L.n2, L.n2s, L.n2b, "#EAF1FF", "#2563EB"]].map(([a, b, c, bg, fg], i) => (
            <motion.div key={a} className="rounded-[14px] p-2.5 flex items-center gap-2" style={{ background: bg }} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.15 }}>
              <div className="min-w-0">
                <div className="text-[11.5px] font-semibold leading-snug" style={{ color: "var(--nx-panel-fg)" }}>{a}</div>
                <div className="text-[10px] truncate" style={{ color: "var(--nx-panel-fg-3)" }}>{b}</div>
              </div>
              <span className="ml-auto shrink-0 rounded-full px-2 py-1 text-[9.5px] font-semibold text-white nx-ping" style={{ background: fg }}>{c}</span>
            </motion.div>
          ))}
          <div className="mt-auto text-[10.5px] flex items-center gap-1.5" style={{ color: "var(--nx-panel-fg-2)" }}>
            <Check size={12} style={{ color: "#2F9E4F" }} /> {L.ok}
          </div>
        </div>

        {/* Intercompañía */}
        <div className="nx-pb !p-4 flex flex-col min-w-0">
          <CardHead icon={ArrowLeftRight} title={L.ic} right={<span className="nx-chip nx-chip-red hidden xl:inline-flex !text-[10px]">{L.icChip}</span>} />
          <div className="flex-1 min-h-0 py-1"><ICNetwork /></div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-[26px] font-medium leading-none tracking-[-0.04em]" style={{ color: "var(--nx-panel-fg)" }}><CountUp to={95} duration={1.3} suffix=" %" /></div>
              <div className="text-[10px] mt-1" style={{ color: "var(--nx-panel-fg-3)" }}>{L.icOk}</div>
            </div>
            <div className="text-right">
              <div className="text-[15px] font-semibold" style={{ color: "#C42B31" }}>21,0k EUR</div>
              <div className="text-[10px]" style={{ color: "var(--nx-panel-fg-3)" }}>{L.icDiff}</div>
            </div>
          </div>
        </div>

        {/* Camino al cierre */}
        <div className="nx-pb !p-4 flex flex-col min-w-0">
          <CardHead icon={TrendingUp} title={L.path} right={<span className="nx-chip nx-chip-dim !text-[10.5px]">{L.pathChip}</span>} />
          <div className="flex-1"><CloseSteps L={L} /></div>
        </div>

        {/* Límites */}
        <div className="nx-pb !p-4 flex flex-col min-w-0">
          <CardHead icon={Gauge} title={L.lim} />
          <div className="flex-1 grid place-items-center"><UsageGauge pct={18} label={L.use} /></div>
          <div className="flex justify-between text-[10px]" style={{ color: "var(--nx-panel-fg-3)" }}>
            <span>{L.eom}</span>
            <span style={{ color: "#F2763A" }}>{L.alert}</span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ---------- Atebiz Management · embudo y cliente ---------- */

export function ManagementScreen({ lang = "es" }) {
  const en = lang === "en";
  const L = en
    ? {
        crumb: ["Sales", "Consulting pipeline"],
        cols: [["Qualification", "3 · €61,000"], ["Proposal", "2 · €76,750"], ["Negotiation", "1 · €54,000"], ["Won", "Mar · 1"]],
        client: "Client · Grupo Norvia", days: "Days delivered", billing: "Billing · October", impl: "Reporting implementation", train: "User training", adj: "Adjustment · kick-off not billable", base: "Base to invoice", forecast: "Weighted forecast",
      }
    : {
        crumb: ["Ventas", "Embudo consultoría"],
        cols: [["Calificación", "3 · 61.000 €"], ["Propuesta", "2 · 76.750 €"], ["Negociación", "1 · 54.000 €"], ["Ganada", "mar · 1"]],
        client: "Cliente · Grupo Norvia", days: "Días entregados", billing: "Facturación · octubre", impl: "Implantación de reporting", train: "Formación a usuarios", adj: "Ajuste · arranque no facturable", base: "Base a facturar", forecast: "Previsión ponderada",
      };
  const deals = [
    [["Lumen Retail", "22.000 €"], ["Arvo Salud", "39.000 €"]],
    [["Grupo Norvia", "48.750 € · 60 %", true], ["Teral Logística", "28.000 €"]],
    [["Basa Energía", "54.000 € · 80 %"]],
    [["Cima Seguros", "31.500 €"]],
  ];
  return (
    <AppFrame product="next-management" crumbs={L.crumb} right={<span className="nx-chip nx-chip-dim">{L.forecast} · 29.250 €</span>}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {L.cols.map(([t, s], i) => (
          <div key={t} className="nx-pb !p-2.5 grid gap-2 content-start">
            <div>
              <div className="text-[12.5px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{t}</div>
              <div className="font-mono text-[10.5px]" style={{ color: "var(--nx-panel-fg-3)" }}>{s}</div>
            </div>
            {deals[i].map(([n, v, hl], k) => (
              <motion.div
                key={n}
                className="rounded-[9px] px-2.5 py-2 text-[11.5px]"
                style={{
                  background: hl ? "#ECF8DD" : "#F6F9F3",
                  border: `1px solid ${hl ? "#8FD16A" : "rgba(15,42,30,.06)"}`,
                  color: "var(--nx-panel-fg-2)",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1 + k * 0.08, duration: 0.4, ease: EASE }}
              >
                <b className="block font-semibold text-[12px]" style={{ color: "var(--nx-panel-fg)" }}>{n}</b>
                {v}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-2.5 mt-2.5">
        <div className="nx-pb grid gap-2 content-start">
          <div className="nx-lbl">{L.client}</div>
          <div className="nx-big">
            <CountUp to={31} duration={1.4} /> <span className="text-[15px]" style={{ color: "var(--nx-panel-fg-3)" }}>/ 45</span>
          </div>
          <div className="text-[12px]" style={{ color: "var(--nx-panel-fg-2)" }}>{L.days}</div>
          <GrowBar pct={68.9} delay={0.4} />
        </div>
        <div className="nx-pb">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[12.5px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.billing}</span>
            <span className="nx-chip nx-chip-amber">{en ? "Cut-off 31 Oct" : "Corte 31 oct"}</span>
          </div>
          <table className="w-full text-[12px]" style={{ color: "var(--nx-panel-fg-2)" }}>
            <tbody className="font-mono">
              {[[L.impl, "11", "10.450 €"], [L.train, "1", "950 €"], [L.adj, "−0,5", "−475 €"]].map(([c, d, v]) => (
                <tr key={c} style={{ borderTop: "1px solid var(--nx-panel-block-line)" }}>
                  <td className="py-1.5 font-sans truncate max-w-[180px]">{c}</td>
                  <td className="py-1.5 text-right">{d}</td>
                  <td className="py-1.5 text-right">{v}</td>
                </tr>
              ))}
              <tr style={{ borderTop: "1px solid var(--nx-panel-block-line)", color: "var(--nx-panel-fg)" }}>
                <td className="py-1.5 font-sans font-semibold">{L.base}</td>
                <td className="py-1.5 text-right">11,5</td>
                <td className="py-1.5 text-right font-semibold">10.925 €</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppFrame>
  );
}

/* ---------- Atebiz IFRS · IFRS 15, 16 y 18 (grupo inventado) ---------- */

function RevenueBars({ en }) {
  const reduce = useReducedMotion();
  const months = en ? ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const rec = [38, 44, 52, 58, 66, 72];
  const def = [30, 26, 22, 18, 14, 10];
  return (
    <div className="grid grid-cols-6 items-end gap-2 h-[110px]">
      {months.map((m, i) => (
        <div key={m} className="flex flex-col items-center gap-1 h-full justify-end">
          <motion.i className="w-full rounded-t-[5px]" style={{ background: "#DCE6F9", height: `${def[i]}%` }} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.2 + i * 0.06 }} />
          <motion.i className="w-full rounded-b-[5px] -mt-1" style={{ background: "linear-gradient(180deg,#7C9CFF,#4D6FE0)", height: `${rec[i]}%`, transformOrigin: "bottom" }} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }} />
          <span className="text-[9px] font-mono" style={{ color: "var(--nx-panel-fg-3)" }}>{m}</span>
        </div>
      ))}
    </div>
  );
}

export function IfrsScreen({ lang = "es" }) {
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const L = en
    ? { crumbs: ["Grupo Norvia · Dec 2026", "IFRS close"], r15: "IFRS 15 · Revenue", r15s: "Recognised vs deferred, by month", po: "performance obligations", rec: "Recognised", dfr: "Deferred",
        r16: "IFRS 16 · Leases", rou: "Right-of-use asset", liab: "Lease liability", int: "Interest this month", contracts: "contracts",
        r18: "IFRS 18 · Income statement", op: "Operating", inv: "Investing", fin: "Financing", opP: "Operating profit", pbf: "Profit before financing and tax",
        mpm: "MPM documented", entries: "Entries ready for the ERP", audit: "Audit trail" }
    : { crumbs: ["Grupo Norvia · dic 2026", "Cierre IFRS"], r15: "IFRS 15 · Ingresos", r15s: "Reconocido frente a diferido, por mes", po: "obligaciones de desempeño", rec: "Reconocido", dfr: "Diferido",
        r16: "IFRS 16 · Arrendamientos", rou: "Derecho de uso", liab: "Pasivo por arrendamiento", int: "Intereses del mes", contracts: "contratos",
        r18: "IFRS 18 · Cuenta de resultados", op: "Explotación", inv: "Inversión", fin: "Financiación", opP: "Resultado de explotación", pbf: "Resultado antes de financiación e impuestos",
        mpm: "MPM documentada", entries: "Asientos listos para el ERP", audit: "Pista de auditoría" };
  return (
    <AppFrame product="atebiz-ifrs" crumbs={L.crumbs} right={<span className="nx-chip nx-live">IFRS 15 · 16 · 18</span>}>
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] grid-rows-[auto_1fr] gap-3 h-full">
        {/* IFRS 15 */}
        <div className="nx-pb !p-4 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.r15}</div>
              <div className="text-[11px]" style={{ color: "var(--nx-panel-fg-3)" }}>{L.r15s}</div>
            </div>
            <div className="text-right">
              <div className="text-[22px] font-medium tracking-[-0.03em] leading-none" style={{ color: "var(--nx-panel-fg)" }}><LiveNumber start={4.82} step={[0.001, 0.003]} every={700} decimals={2} suffix=" M €" locale={locale} /></div>
              <div className="text-[10px] mt-1" style={{ color: "var(--nx-panel-fg-3)" }}>128 {L.po}</div>
            </div>
          </div>
          <div className="mt-3"><RevenueBars en={en} /></div>
          <div className="flex gap-3 mt-2 text-[10px]" style={{ color: "var(--nx-panel-fg-2)" }}>
            <span><i className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#4D6FE0" }} />{L.rec}</span>
            <span><i className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#DCE6F9" }} />{L.dfr}</span>
          </div>
        </div>

        {/* IFRS 16 */}
        <div className="nx-pb !p-4 min-w-0 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.r16}</div>
            <span className="nx-chip nx-chip-dim !text-[10px]">42 {L.contracts}</span>
          </div>
          {[[L.rou, 2.41, "#2F9E4F", 82], [L.liab, 2.63, "#F2763A", 90]].map(([l, v, c, w]) => (
            <div key={l}>
              <div className="flex justify-between text-[11px]" style={{ color: "var(--nx-panel-fg-2)" }}>
                <span>{l}</span><b style={{ color: "var(--nx-panel-fg)" }}>{v.toLocaleString(locale)} M €</b>
              </div>
              <div className="h-2 rounded-full mt-1 overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
                <motion.i className="block h-full rounded-full relative overflow-hidden" style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1.1, ease: EASE }}>
                  <span className="absolute inset-0 nx-shimmer" />
                </motion.i>
              </div>
            </div>
          ))}
          <div className="mt-auto flex items-center justify-between rounded-[12px] px-3 py-2" style={{ background: "#F3F7F0" }}>
            <span className="text-[10.5px]" style={{ color: "var(--nx-panel-fg-2)" }}>{L.int}</span>
            <span className="font-mono text-[13px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>8.214 €</span>
          </div>
        </div>

        {/* IFRS 18 */}
        <div className="nx-pb !p-4 col-span-2 min-w-0 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4 items-center">
          <div>
            <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.r18}</div>
            <div className="flex h-9 mt-3 rounded-[10px] overflow-hidden">
              {[[L.op, 64, "#2F9E4F"], [L.inv, 21, "#7C9CFF"], [L.fin, 15, "#F2B53A"]].map(([l, w, c], i) => (
                <motion.div key={l} className="h-full grid place-items-center text-[10px] font-semibold text-white truncate px-1" style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: EASE }}>
                  {l}
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {[[L.opP, "7,9 M €"], [L.pbf, "8,6 M €"]].map(([l, v]) => (
                <div key={l} className="rounded-[12px] px-3 py-2" style={{ background: "#F3F7F0" }}>
                  <div className="text-[9.5px] leading-tight" style={{ color: "var(--nx-panel-fg-3)" }}>{l}</div>
                  <div className="text-[16px] font-medium tracking-[-0.02em]" style={{ color: "var(--nx-panel-fg)" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            {[[L.mpm, "#2F9E4F"], [L.entries, "#2F9E4F"], [L.audit, "#2F9E4F"]].map(([l, c], i) => (
              <motion.div key={l} className="flex items-center gap-2 rounded-[12px] px-3 py-2 bg-white" style={{ boxShadow: "0 0 0 1px rgba(15,42,30,.06)" }} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }}>
                <span className="w-5 h-5 rounded-full grid place-items-center nx-ping" style={{ background: "#E6F6DF", color: c }}><Check size={12} /></span>
                <span className="text-[11.5px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{l}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ---------- Atebiz Planning · FP&A (grupo inventado) ---------- */

function PlanChart({ en }) {
  const reduce = useReducedMotion();
  const months = en ? ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"] : ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const budget = [52, 54, 57, 58, 60, 63, 61, 59, 64, 67, 69, 74];
  const real = [50, 55, 59, 61, 63, 66, 64, 62];
  const fc = [null, null, null, null, null, null, null, 62, 67, 70, 72, 78];
  const W = 340, H = 100, x = (i) => 12 + i * ((W - 24) / 11), y = (v) => H - (v - 40) * 2.1;
  const line = (arr) => arr.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H + 14}`} className="w-full h-[130px]" aria-hidden="true">
      {real.map((v, i) => (
        <motion.rect key={i} x={x(i) - 9} width="18" rx="4" fill="#DCD3F7" y={y(v)} height={H - y(v)} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} style={{ transformOrigin: `${x(i)}px ${H}px` }} transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }} />
      ))}
      <polyline points={line(budget)} fill="none" stroke="#9AA9A0" strokeWidth="1.5" strokeDasharray="4 3" />
      <motion.polyline points={line(real)} fill="none" stroke="#7C5CD6" strokeWidth="2.4" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: EASE }} />
      <motion.polyline points={line(fc)} fill="none" stroke="#B794F6" strokeWidth="2.2" strokeDasharray="5 4" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} />
      <circle cx={x(7)} cy={y(62)} r="3.5" fill="#7C5CD6" className="nx-ping" />
      {months.map((m, i) => (
        <text key={i} x={x(i)} y={H + 11} textAnchor="middle" fontSize="8" fontFamily="ui-monospace,monospace" fill="#8A9A90">{m}</text>
      ))}
    </svg>
  );
}

export function PlanningScreen({ lang = "es" }) {
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const L = en
    ? { crumbs: ["Grupo Norvia · 2027", "Budget & forecast"], chart: "Revenue · actual, budget and forecast", chartS: "Rolling forecast from August close", real: "Actual", bud: "Budget", fc: "Forecast",
        sc: "Scenarios · EBITDA 2027", scs: [["Base", 11.8, true], ["Upside", 13.1], ["Downside", 10.2]], drivers: "Drivers: price +2 %, volume +5 %, headcount 312",
        var: "Variance by company · YTD", cols: ["Company", "Actual", "Budget", "Var."], v: "v3 approved" }
    : { crumbs: ["Grupo Norvia · 2027", "Presupuesto y forecast"], chart: "Ingresos · real, presupuesto y forecast", chartS: "Forecast rolling desde el cierre de agosto", real: "Real", bud: "Presupuesto", fc: "Forecast",
        sc: "Escenarios · EBITDA 2027", scs: [["Base", 11.8, true], ["Optimista", 13.1], ["Pesimista", 10.2]], drivers: "Drivers: precio +2 %, volumen +5 %, plantilla 312",
        var: "Desviación por sociedad · YTD", cols: ["Sociedad", "Real", "Ppto.", "Desv."], v: "v3 aprobada" };
  const rows = [["Norvia Ibérica", 18.4, 17.6], ["Norvia France", 9.7, 10.1], ["Norvia Portugal", 4.2, 3.9]];
  return (
    <AppFrame product="atebiz-planning" crumbs={L.crumbs} right={<span className="nx-chip nx-live">{L.v}</span>}>
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] grid-rows-[auto_1fr] gap-3 h-full">
        <div className="nx-pb !p-4 min-w-0">
          <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.chart}</div>
          <div className="text-[11px]" style={{ color: "var(--nx-panel-fg-3)" }}>{L.chartS}</div>
          <div className="mt-2"><PlanChart en={en} /></div>
          <div className="flex gap-3 text-[10px]" style={{ color: "var(--nx-panel-fg-2)" }}>
            <span><i className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#7C5CD6" }} />{L.real}</span>
            <span><i className="inline-block w-3 h-0 mr-1 align-middle" style={{ borderTop: "2px dashed #9AA9A0" }} />{L.bud}</span>
            <span><i className="inline-block w-3 h-0 mr-1 align-middle" style={{ borderTop: "2px dashed #B794F6" }} />{L.fc}</span>
          </div>
        </div>

        <div className="nx-pb !p-4 min-w-0 flex flex-col gap-2">
          <div className="text-[14px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{L.sc}</div>
          {L.scs.map(([l, v, on], i) => (
            <motion.div key={l} className="flex items-center justify-between rounded-[12px] px-3 py-2" style={on ? { background: "#7C5CD6", color: "#fff" } : { background: "#F4F1FC", color: "var(--nx-panel-fg)" }} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.12 }}>
              <span className="text-[11.5px] font-semibold">{l}</span>
              <span className="font-mono text-[13px] font-semibold">{on ? <LiveNumber start={v} step={[0.001, 0.003]} every={800} decimals={2} suffix=" M €" locale={locale} /> : `${v.toLocaleString(locale, { minimumFractionDigits: 1 })} M €`}</span>
            </motion.div>
          ))}
          <div className="mt-auto text-[10px] leading-snug" style={{ color: "var(--nx-panel-fg-3)" }}>{L.drivers}</div>
        </div>

        <div className="nx-pb !p-4 col-span-2 min-w-0">
          <div className="text-[14px] font-semibold mb-2" style={{ color: "var(--nx-panel-fg)" }}>{L.var}</div>
          <table className="w-full text-[11.5px]">
            <thead>
              <tr style={{ color: "var(--nx-panel-fg-3)" }}>
                {L.cols.map((c, i) => <th key={c} className={`font-medium pb-1 ${i ? "text-right" : "text-left"}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(([n, r, b]) => {
                const d = ((r - b) / b) * 100;
                const up = d >= 0;
                return (
                  <tr key={n} style={{ borderTop: "1px solid rgba(15,42,30,.06)", color: "var(--nx-panel-fg)" }}>
                    <td className="py-1.5">{n}</td>
                    <td className="py-1.5 text-right font-mono">{r.toLocaleString(locale, { minimumFractionDigits: 1 })} M €</td>
                    <td className="py-1.5 text-right font-mono" style={{ color: "var(--nx-panel-fg-2)" }}>{b.toLocaleString(locale, { minimumFractionDigits: 1 })} M €</td>
                    <td className="py-1.5 text-right">
                      <span className="rounded-full px-2 py-0.5 text-[10.5px] font-semibold" style={up ? { background: "#E6F6DF", color: "#1E7A3A" } : { background: "#FDECE4", color: "#C2551E" }}>
                        {up ? "+" : "−"}{Math.abs(d).toLocaleString(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} %
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppFrame>
  );
}

export const APP_SCREENS = {
  "next-reporting": ReportingScreen,
  "next-data": DataScreen,
  "atebiz-planning": PlanningScreen,
  "next-management": ManagementScreen,
  "atebiz-ifrs": IfrsScreen,
};
