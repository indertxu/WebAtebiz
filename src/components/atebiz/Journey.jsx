import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, BarChart3, Check, Database, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRODUCT_LINKS } from "@/lib/i18n-translations";
import { DataScreen, ReportingScreen } from "./AppScreens";
import DataField from "./DataField";
import { LiveNumber } from "./fx";
import BrandLogo from "./BrandLogo";
import { Fit, Wipe, useMedia } from "./morph";

/*
  Escena fija del inicio. Un solo marco recorre toda la historia, dirigido por el scroll
  (va y vuelve si subes):
    0.00–0.10  hero: el marco asoma abajo, inclinado, y sube hasta el centro
    0.10–0.16  el marco se desplaza a la derecha y aparece el texto del paso
    0.16–0.80  cinco pasos; el contenido del marco se transforma de uno al siguiente
    0.80–0.92  el marco se divide en las tres tarjetas de producto
*/

const S0 = 0.16;
const S1 = 0.8;
const STEPS = 4;
const SEG = (S1 - S0) / STEPS;
const seg = (i) => [S0 + i * SEG, S0 + (i + 1) * SEG];

/* Número que sigue a un valor de 0 a 1 */
function useScrubNumber(t, to, { decimals = 0, locale = "es-ES" } = {}) {
  return useTransform(t, (v) => (Math.max(0, Math.min(1, v)) * to).toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
}

/* ---------- Visuales de cada paso (todo depende de t ∈ [0,1]) ---------- */

function PanelHead({ title, tag }) {
  return (
    <div className="flex items-center gap-2.5 px-5 pt-4 pb-2 text-[17px] font-medium tracking-[-0.02em]" style={{ color: "var(--nx-panel-fg)" }}>
      <img src="/logo.png" alt="" width="22" height="22" />
      {title}
      <span className="nx-panel-tag nx-live">{tag}</span>
    </div>
  );
}

const SOURCES = {
  es: [["Norvia Iberia", "Business Central", "microsoft", "BC"], ["Norvia UK", "Supabase · PostgreSQL", "supabase", "SB"], ["CRM y proyectos", "HubSpot", "hubspot", "HS"], ["Ventas retail", "Excel", "excel", "XLS"]],
  en: [["Norvia Iberia", "Business Central", "microsoft", "BC"], ["Norvia UK", "Supabase · PostgreSQL", "supabase", "SB"], ["CRM & projects", "HubSpot", "hubspot", "HS"], ["Retail sales", "Excel", "excel", "XLS"]],
};

/* Línea con datos que viajan sin parar */
function FlowSegment({ t, from, d = "M0 6 L100 6", h = 12, dur = 1.6, delay = 0, color = "#5DBB63" }) {
  const o = useTransform(t, [from, from + 0.12], [0, 1]);
  return (
    <motion.svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" className="w-full" style={{ height: h, opacity: o, overflow: "visible" }} aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" className="nx-flow-line" />
      <circle r="3.2" fill={color}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
      </circle>
    </motion.svg>
  );
}

function StepErp({ t, en }) {
  const sources = SOURCES[en ? "en" : "es"];
  const ok = en ? "No issues" : "Sin problemas";
  const ys = [30, 100, 170, 240];
  return (
    <div className="h-full flex flex-col">
      <PanelHead title={en ? "Data flow" : "Flujo de datos"} tag={en ? "4 integrations · live" : "4 integraciones · en vivo"} />
      <div className="flex-1 grid grid-cols-[minmax(0,1.35fr)_28px_minmax(0,0.9fr)_54px_minmax(0,1fr)] items-center px-5 pb-4">
        <div className="grid gap-2">
          {sources.map(([n, s, logo], i) => (
            <SourceTile key={n} t={t} name={n} sub={s} logo={logo} delay={i * 0.08} ok={ok} />
          ))}
        </div>
        <div className="grid gap-2">
          {sources.map(([n], i) => (
            <div key={n} className="h-[58px] grid items-center">
              <FlowSegment t={t} from={0.12 + i * 0.08} dur={1.3 + i * 0.15} delay={i * 0.3} />
            </div>
          ))}
        </div>
        <div className="grid gap-2">
          {sources.map(([n, , , c], i) => (
            <Connector key={n} t={t} label={`${en ? "Connector" : "Conector"} ${c}`} delay={0.18 + i * 0.08} />
          ))}
        </div>
        <MergeWires t={t} ys={ys} />
        <DeepCounter t={t} en={en} />
      </div>
    </div>
  );
}

function MergeWires({ t, ys }) {
  const o = useTransform(t, [0.4, 0.55], [0, 1]);
  return (
    <motion.svg viewBox="0 0 54 270" preserveAspectRatio="none" className="w-full h-[262px]" style={{ opacity: o, overflow: "visible" }} aria-hidden="true">
      {ys.map((y, i) => {
        const d = `M0 ${y} C30 ${y} 24 135 54 135`;
        return (
          <g key={y}>
            <path d={d} fill="none" stroke="#D9A441" strokeOpacity="0.35" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={d} fill="none" stroke="#D9A441" strokeWidth="2" vectorEffect="non-scaling-stroke" className="nx-flow-line" />
            <circle r="3.4" fill="#D9A441">
              <animateMotion dur={`${1.5 + i * 0.2}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        );
      })}
    </motion.svg>
  );
}

function SourceTile({ t, name, sub, logo, delay, ok }) {
  const on = useTransform(t, [delay, delay + 0.18], [0, 1]);
  const x = useTransform(t, [delay, delay + 0.18], [-18, 0]);
  return (
    <motion.div className="nx-pb !rounded-[14px] !p-2 flex items-center gap-2.5 h-[58px]" style={{ opacity: on, x, borderLeft: "3px solid #5DBB63" }}>
      <span className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0 bg-white" style={{ boxShadow: "0 0 0 1px rgba(15,42,30,.07)" }}>
        <BrandLogo name={logo} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] font-semibold truncate leading-tight" style={{ color: "var(--nx-panel-fg)" }}>{name}</div>
        <div className="text-[10px] truncate" style={{ color: "var(--nx-panel-fg-3)" }} title={ok}>{sub}</div>
      </div>
      <span className="hidden xl:inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold shrink-0" style={{ background: "#E6F6DF", color: "#1E7A3A" }}>
        <i className="w-1.5 h-1.5 rounded-full nx-ping" style={{ background: "#3FB65C" }} />
        100 %
      </span>
    </motion.div>
  );
}

function Connector({ t, label, delay }) {
  const on = useTransform(t, [delay, delay + 0.18], [0, 1]);
  const scale = useTransform(t, [delay, delay + 0.18], [0.85, 1]);
  return (
    <motion.div className="nx-pb !rounded-[14px] !p-2 flex items-center gap-2 h-[58px]" style={{ opacity: on, scale }}>
      <span className="w-7 h-7 rounded-full grid place-items-center shrink-0" style={{ background: "#0E3B26", color: "#C8F07A" }}>
        <RefreshCw size={12} className="nx-spin-slow" />
      </span>
      <div className="min-w-0">
        <div className="text-[11.5px] font-semibold truncate" style={{ color: "var(--nx-panel-fg)" }}>{label}</div>
        <div className="text-[9.5px]" style={{ color: "var(--nx-panel-fg-3)" }}>API REST · sync</div>
      </div>
    </motion.div>
  );
}

function DeepCounter({ t, en }) {
  const o = useTransform(t, [0.45, 0.65], [0, 1]);
  const s = useTransform(t, [0.45, 0.65], [0.9, 1]);
  return (
    <motion.div className="nx-app-deep p-4 grid gap-1.5" style={{ opacity: o, scale: s }}>
      <span className="w-8 h-8 rounded-[10px] grid place-items-center nx-ping" style={{ background: "#C8F07A", color: "#0E3B26" }}>
        <Database size={15} />
      </span>
      <div className="text-[14px] font-semibold mt-1">Atebiz Data</div>
      <div className="text-[10.5px] opacity-75">{en ? "Rows read today" : "Filas leídas hoy"}</div>
      <div className="font-mono text-[19px] tracking-[-0.03em]" style={{ color: "#C8F07A" }}>
        <LiveNumber start={12400000} step={[900, 3400]} every={140} locale={en ? "en-GB" : "es-ES"} />
      </div>
      <div className="flex items-center gap-1.5 text-[9.5px] opacity-80"><i className="w-1.5 h-1.5 rounded-full nx-blink" style={{ background: "#C8F07A" }} />{en ? "loading now" : "cargando ahora"}</div>
    </motion.div>
  );
}

const LAYER_SRC = [["Norvia Iberia", "microsoft"], ["Norvia UK", "supabase"], ["CRM", "hubspot"], ["Retail", "excel"]];

function LayerCol({ t, from, to, label, sub, tint, line, values, total, locale }) {
  const o = useTransform(t, [from, from + 0.12], [0, 1]);
  const y = useTransform(t, [from, from + 0.12], [16, 0]);
  const n = useScrubNumber(useTransform(t, [from, to], [0, 1]), total, { locale });
  const max = Math.max(...values);
  return (
    <motion.div className="nx-pb !rounded-[18px] !p-0 overflow-hidden flex flex-col h-full" style={{ opacity: o, y, borderTop: `3px solid ${line}` }}>
      <div className="px-3 pt-2.5 pb-2" style={{ background: `linear-gradient(180deg, ${tint}, transparent)` }}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: line }}>
            <i className="w-3.5 h-3.5 rounded-[4px]" style={{ background: line }} />
            {label}
          </span>
          <motion.span className="font-mono text-[13px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>{n}</motion.span>
        </div>
        <div className="text-[11px] font-semibold mt-1" style={{ color: "var(--nx-panel-fg)" }}>{sub}</div>
      </div>
      <div className="flex-1 flex flex-col justify-around px-3 pb-3 pt-1">
        {values.map((v, i) => (
          <LayerRow key={LAYER_SRC[i][0]} t={t} from={from + 0.05 + i * 0.04} name={LAYER_SRC[i][0]} logo={LAYER_SRC[i][1]} v={v} pct={(v / max) * 100} line={line} locale={locale} />
        ))}
      </div>
    </motion.div>
  );
}

function LayerRow({ t, from, name, logo, v, pct, line, locale }) {
  const w = useTransform(t, [from, from + 0.25], ["0%", `${pct}%`]);
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[9.5px]" style={{ color: "var(--nx-panel-fg-2)" }}>
        <BrandLogo name={logo} size={11} />
        <span className="truncate">{name}</span>
        <span className="ml-auto font-mono" style={{ color: "var(--nx-panel-fg)" }}>{v.toLocaleString(locale)}</span>
      </div>
      <div className="h-[5px] rounded-full mt-1 overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
        <motion.i className="block h-full rounded-full relative overflow-hidden" style={{ width: w, background: line }}>
          <span className="absolute inset-0 nx-shimmer" />
        </motion.i>
      </div>
    </div>
  );
}

/* Datos que pasan de una capa a la siguiente */
function LayerLink({ t, from, color }) {
  const o = useTransform(t, [from, from + 0.1], [0, 1]);
  return (
    <motion.div className="h-full flex flex-col justify-around pt-12 pb-3" style={{ opacity: o }}>
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} viewBox="0 0 20 8" className="w-full h-2" style={{ overflow: "visible" }} aria-hidden="true">
          <path d="M0 4 L20 4" stroke={color} strokeOpacity="0.4" strokeWidth="1.6" />
          <circle r="2.4" fill={color}>
            <animateMotion dur={`${0.9 + i * 0.12}s`} begin={`${i * 0.2}s`} repeatCount="indefinite" path="M0 4 L20 4" />
          </circle>
        </svg>
      ))}
    </motion.div>
  );
}

function StepData({ t, en, locale }) {
  const destO = useTransform(t, [0.6, 0.8], [0, 1]);
  const destX = useTransform(t, [0.6, 0.8], [20, 0]);
  return (
    <div className="h-full flex flex-col">
      <PanelHead title={en ? "Data layers" : "Capas de datos"} tag="bronze → silver → gold" />
      <div className="flex-1 grid grid-cols-[minmax(0,1fr)_16px_minmax(0,1fr)_16px_minmax(0,1fr)_16px_minmax(0,0.95fr)] items-stretch px-5 pb-5 pt-1">
        <LayerCol t={t} from={0} to={0.35} label="Bronze" sub={en ? "Raw ledger" : "Tal cual llegó"} tint="#FBEBDD" line="#C9773F" values={[4130412, 2210950, 1904320, 1050000]} total={9295682} locale={locale} />
        <LayerLink t={t} from={0.2} color="#C9773F" />
        <LayerCol t={t} from={0.18} to={0.5} label="Silver" sub={en ? "Standardised" : "Limpio y cuadrado"} tint="#EDF0F2" line="#7E8C99" values={[4130412, 2210950, 1904320, 1050000]} total={9295682} locale={locale} />
        <LayerLink t={t} from={0.38} color="#7E8C99" />
        <LayerCol t={t} from={0.36} to={0.7} label="Gold" sub={en ? "Mapped and balanced" : "Mapeado y cuadrado"} tint="#FBF1D7" line="#C99A22" values={[2972464, 1319778, 1000758, 841070]} total={6134070} locale={locale} />
        <LayerLink t={t} from={0.58} color="#C99A22" />
        <motion.div className="nx-app-deep p-4 flex flex-col justify-center gap-1.5" style={{ opacity: destO, x: destX }}>
          <span className="w-8 h-8 rounded-[10px] grid place-items-center nx-ping" style={{ background: "#C8F07A", color: "#0E3B26" }}>
            <BarChart3 size={15} />
          </span>
          <div className="text-[13.5px] font-semibold mt-1 leading-snug">{en ? "Analysis · Reports" : "Análisis · Informes"}</div>
          <div className="text-[10px] opacity-75 leading-snug">{en ? "Gold, ready to analyse and report" : "Gold, listo para analizar e informar"}</div>
          <div className="font-mono text-[18px] tracking-[-0.03em] mt-1" style={{ color: "#C8F07A" }}>
            <LiveNumber start={6134070} step={[300, 1500]} every={180} locale={locale} />
          </div>
          <div className="text-[9.5px] opacity-70">{en ? "rows from the latest runs" : "filas de las últimas ejecuciones"}</div>
          <div className="flex gap-1.5 mt-2">
            {["powerbi", "excel", "teams"].map((b) => (
              <span key={b} className="w-7 h-7 rounded-[8px] grid place-items-center bg-white"><BrandLogo name={b} size={15} /></span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StepReporting({ t, lang }) {
  // El dashboard real; el gráfico y los KPIs ya se animan solos al entrar
  const scale = useTransform(t, [0, 1], [0.98, 1]);
  return (
    <motion.div className="h-full overflow-hidden" style={{ scale }}>
      <ReportingScreen lang={lang} />
    </motion.div>
  );
}

function Slide({ t, i, title, children }) {
  const rot = useTransform(t, [0.1, 0.7], [0, (i - 1.5) * 9]);
  const x = useTransform(t, [0.1, 0.7], [0, (i - 1.5) * 130]);
  const y = useTransform(t, [0.1, 0.7], [i * -4, Math.abs(i - 1.5) * 14]);
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -ml-[115px] -mt-[75px] w-[230px] h-[150px] rounded-[16px] p-3.5 grid content-between"
      style={{ rotate: rot, x, y, background: "#fff", boxShadow: "0 0 0 1px rgba(15,42,30,.06), 0 18px 40px -18px rgba(15,42,30,.45)", zIndex: i }}
    >
      <div className="text-[11.5px] font-semibold" style={{ color: "#0F2A1E" }}>{title}</div>
      <div className="nx-float" style={{ animationDelay: `${i * 0.5}s` }}>{children}</div>
    </motion.div>
  );
}

function StepBoard({ t, en }) {
  const done = useTransform(t, [0.75, 0.9], [0, 1]);
  const titles = en ? ["Group P&L", "Cash flow", "KPIs by company", "Operations"] : ["Cuenta de resultados", "Flujo de caja", "KPIs por sociedad", "Operaciones"];
  return (
    <div className="h-full flex flex-col">
      <PanelHead title={en ? "Management pack · December" : "Pack de dirección · diciembre"} tag=".pptx" />
      <div className="relative flex-1 min-h-[240px]">
        {titles.map((ti, i) => (
          <Slide key={ti} t={t} i={i} title={ti}>
            <div className="grid grid-cols-4 items-end gap-1.5 h-[66px]">
              {[40, 65, 52, 80].map((h, k) => (
                <i key={k} className="rounded-[4px]" style={{ height: `${((h + i * 7) % 90) + 10}%`, background: k === 3 ? "linear-gradient(180deg,#9BDB5E,#2F9E4F)" : "#E4EDE6" }} />
              ))}
            </div>
          </Slide>
        ))}
        <motion.div className="absolute left-1/2 bottom-5 -translate-x-1/2 nx-chip !py-2 !px-3 !text-[12px]" style={{ opacity: done }}>
          <Check size={13} /> {en ? "Exported · day 5" : "Exportado · día 5"}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- Texto del paso (izquierda) ---------- */

function StepText({ p, i, step, n }) {
  const [a, b] = seg(i);
  const fadeIn = i === 0 ? [0.1, 0.15] : [a - 0.01, a + 0.03];
  const fadeOut = i === n - 1 ? [S1 - 0.02, S1 + 0.02] : [b - 0.03, b + 0.01];
  const opacity = useTransform(p, [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]], [0, 1, 1, 0]);
  const y = useTransform(p, [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]], [40, 0, 0, -40]);
  const blur = useTransform(p, [fadeIn[0], fadeIn[1], fadeOut[0], fadeOut[1]], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.div className="absolute inset-x-0 top-0" style={{ opacity, y, filter: blur }}>
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-full grid place-items-center font-mono text-[12px]" style={{ background: "var(--nx-btn)", color: "var(--nx-btn-fg)" }}>{i + 1}</span>
        <span className="font-mono text-[12px] uppercase tracking-[0.08em]" style={{ color: "var(--nx-fg-3)" }}>
          {step.k} · {i + 1}/{n}
        </span>
      </div>
      <h2 className="nx-h2 mt-4 !text-[clamp(30px,3.8vw,52px)]">{step.title}</h2>
      <p className="nx-lead mt-3 sm:mt-4 !text-[15px] sm:!text-[16.5px] !max-w-[46ch] line-clamp-3 lg:line-clamp-none">{step.desc}</p>
    </motion.div>
  );
}

/* Tarjeta de producto en la que se divide el marco */
/* ---------- Tarjetas de la familia: cada una con su color y una mini vista viva ---------- */

const ACCENT = {
  "next-data": { c: "#9BDB5E", soft: "rgba(155,219,94,.14)", n: "01" },
  "next-reporting": { c: "#34D399", soft: "rgba(52,211,153,.14)", n: "02" },
  "atebiz-planning": { c: "#B794F6", soft: "rgba(183,148,246,.14)", n: "03" },
  "next-management": { c: "#F2B53A", soft: "rgba(242,181,58,.14)", n: "04" },
  "atebiz-ifrs": { c: "#8FA8FF", soft: "rgba(143,168,255,.14)", n: "05" },
};

function MiniData() {
  const logos = ["microsoft", "supabase", "hubspot"];
  return (
    <div className="h-full grid grid-cols-[auto_1fr_auto] items-center gap-2 px-4">
      <div className="grid gap-1.5">
        {logos.map((l) => (
          <span key={l} className="w-7 h-7 rounded-[8px] grid place-items-center bg-white" style={{ boxShadow: "0 0 0 1px rgba(15,42,30,.07)" }}>
            <BrandLogo name={l} size={15} />
          </span>
        ))}
      </div>
      <svg viewBox="0 0 100 90" preserveAspectRatio="none" className="w-full h-[90px]" style={{ overflow: "visible" }} aria-hidden="true">
        {[14, 45, 76].map((y, i) => {
          const d = `M0 ${y} C50 ${y} 50 45 100 45`;
          return (
            <g key={y}>
              <path d={d} fill="none" stroke="#9BDB5E" strokeOpacity=".35" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              <circle r="2.6" fill="#2F9E4F">
                <animateMotion dur={`${1.4 + i * 0.25}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="grid gap-1 w-[74px]">
        {[["Gold", "#C99A22", 88], ["Silver", "#7E8C99", 70], ["Bronze", "#C9773F", 100]].map(([l, c, w]) => (
          <div key={l}>
            <div className="text-[8.5px] font-semibold" style={{ color: c }}>{l}</div>
            <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
              <i className="block h-full rounded-full relative overflow-hidden" style={{ width: `${w}%`, background: c }}>
                <span className="absolute inset-0 nx-shimmer" />
              </i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniReporting({ locale }) {
  const d = "M0 62 C14 58 22 50 34 52 C48 54 56 38 70 36 C84 34 90 22 100 14";
  return (
    <div className="h-full flex flex-col justify-between px-4 py-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[8.5px] font-mono uppercase tracking-[0.08em]" style={{ color: "#7D9186" }}>EBITDA · YTD</div>
          <div className="text-[19px] font-medium tracking-[-0.03em]" style={{ color: "#0F2A1E" }}>
            <LiveNumber start={11.2} step={[0.001, 0.004]} every={600} decimals={2} suffix=" M €" locale={locale} />
          </div>
        </div>
        <span className="rounded-full px-2 py-1 text-[9.5px] font-semibold" style={{ background: "#E6F6DF", color: "#1E7A3A" }}>↗ +13 %</span>
      </div>
      <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="w-full h-[54px]" style={{ overflow: "visible" }} aria-hidden="true">
        <path d={`${d} L100 70 L0 70 Z`} fill="#34D399" opacity=".16" />
        <path d={d} fill="none" stroke="#1E9E6A" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx="100" cy="14" r="3" fill="#1E9E6A">
          <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function MiniPlanning({ en }) {
  const budget = "M0 58 L100 22";
  const actual = "M0 60 C12 56 20 50 30 49 C40 48 48 40 58 37";
  const fc = "M58 37 C70 33 82 26 100 18";
  return (
    <div className="h-full flex flex-col justify-between px-4 py-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[8.5px] font-mono uppercase tracking-[0.08em] whitespace-nowrap" style={{ color: "#7D9186" }}>{en ? "Forecast vs budget" : "Forecast vs ppto."}</div>
          <div className="text-[19px] font-medium tracking-[-0.03em] whitespace-nowrap" style={{ color: "#0F2A1E" }}>{en ? "+4.2 %" : "+4,2 %"}</div>
        </div>
        <span className="rounded-full px-2 py-1 text-[9.5px] font-semibold whitespace-nowrap" style={{ background: "#EFE9FC", color: "#6B4FC4" }}>{en ? "Base · 2027" : "Base · 2027"}</span>
      </div>
      <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="w-full h-[54px]" style={{ overflow: "visible" }} aria-hidden="true">
        <path d={budget} fill="none" stroke="#9AA9A0" strokeWidth="1.4" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        <path d={actual} fill="none" stroke="#7C5CD6" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        <path d={fc} fill="none" stroke="#B794F6" strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke">
          <animate attributeName="stroke-dashoffset" values="14;0" dur="1.2s" repeatCount="indefinite" />
        </path>
        <circle cx="58" cy="37" r="3" fill="#7C5CD6">
          <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function MiniManagement({ en }) {
  const cols = en ? ["Lead", "Proposal", "Won"] : ["Lead", "Propuesta", "Ganado"];
  return (
    <div className="h-full grid grid-cols-3 gap-2 px-3 py-3">
      {cols.map((c, i) => (
        <div key={c} className="rounded-[10px] p-1.5 grid content-start gap-1.5" style={{ background: "rgba(255,255,255,.7)" }}>
          <div className="text-[8.5px] font-semibold uppercase tracking-[0.06em]" style={{ color: "#7D9186" }}>{c}</div>
          {[0, 1].slice(0, i === 2 ? 1 : 2).map((k) => (
            <div key={k} className="rounded-[7px] bg-white p-1.5" style={{ boxShadow: "0 1px 3px rgba(15,42,30,.08)" }}>
              <i className="block h-1.5 w-4/5 rounded-full" style={{ background: "#E4EDE6" }} />
              <i className="block h-1.5 w-1/2 rounded-full mt-1" style={{ background: i === 2 ? "#F2B53A" : "#E4EDE6" }} />
            </div>
          ))}
          {i === 1 && (
            <div className="rounded-[7px] bg-white p-1.5 nx-mgmt-move" style={{ boxShadow: "0 6px 14px -6px rgba(242,181,58,.7)", outline: "1.5px solid #F2B53A" }}>
              <i className="block h-1.5 w-3/4 rounded-full" style={{ background: "#F7D58A" }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniIfrs() {
  const items = [["IFRS 15", 78], ["IFRS 16", 64], ["IFRS 18", 52]];
  return (
    <div className="h-full flex flex-col justify-center gap-2 px-4">
      {items.map(([l, w], i) => (
        <div key={l} className="flex items-center gap-2">
          <span className="w-[54px] text-[10px] font-mono font-semibold" style={{ color: "#3B55B8" }}>{l}</span>
          <div className="flex-1 h-[7px] rounded-full overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
            <i className="block h-full rounded-full relative overflow-hidden" style={{ width: `${w}%`, background: "linear-gradient(90deg,#4D6FE0,#8FA8FF)" }}>
              <span className="absolute inset-0 nx-shimmer" style={{ animationDelay: `${i * 0.4}s` }} />
            </i>
          </div>
          <span className="w-4 h-4 rounded-full grid place-items-center nx-ping" style={{ background: "#E6F6DF", color: "#2F9E4F" }}><Check size={10} /></span>
        </div>
      ))}
    </div>
  );
}

function ProductCard({ p, i, n, product, f, en, locale, desktop }) {
  const x = useTransform(p, [0.8, 0.9], [desktop ? `${((n - 1) / 2 - i) * 104}%` : "0%", "0%"]);
  const scale = useTransform(p, [0.8, 0.9], [0.7, 1]);
  const opacity = useTransform(p, [0.79, 0.84], [0, 1]);
  const web = PRODUCT_LINKS[product.key]?.web;
  const a = ACCENT[product.key];
  const Mini = { "next-data": MiniData, "next-reporting": MiniReporting, "atebiz-planning": MiniPlanning, "next-management": MiniManagement, "atebiz-ifrs": MiniIfrs }[product.key] || MiniData;
  return (
    <motion.article
      className="nx-family-card group relative flex flex-col min-w-0 rounded-[22px] overflow-hidden w-[80%] sm:w-[46%] lg:w-[31%] xl:w-auto shrink-0 snap-center"
      style={{ x, scale, opacity, "--acc": a.c, "--acc-soft": a.soft }}
    >
      {/* Mini vista del producto */}
      <div className="hidden sm:block relative h-[118px] m-2 mb-0 rounded-[16px] overflow-hidden nx-family-mini">
        <Mini en={en} locale={locale} />
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5 sm:pt-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold" style={{ color: "var(--acc)" }}>{a.n}</span>
          <span className="h-px flex-1" style={{ background: "var(--nx-line)" }} />
          <span className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold leading-none" style={{ background: "var(--acc-soft)", color: "var(--acc)" }}>
            {product.status}
          </span>
        </div>
        <h3 className="mt-3 text-[20px] xl:text-[18px] 2xl:text-[20px] font-semibold whitespace-nowrap tracking-[-0.03em] leading-tight" style={{ color: "var(--nx-fg)" }}>{product.name}</h3>
        <div className="mt-1 text-[12.5px] font-medium" style={{ color: "var(--acc)" }}>{product.category}</div>
        <p className="mt-3 text-[15px] font-semibold leading-snug" style={{ color: "var(--nx-fg)" }}>{product.headline}</p>
        <p className="nx-body text-[13.5px] mt-2 leading-relaxed hidden sm:[display:-webkit-box] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden">{product.desc}</p>

        <div className="mt-auto pt-4 flex flex-col gap-2.5">
          {web ? (
            <a href={web} target="_blank" rel="noopener noreferrer" className="nx-family-cta justify-center nx-focus">
              {product.cta} <ArrowUpRight size={15} />
            </a>
          ) : (
            <Link to="/contacto" className="nx-family-cta justify-center nx-focus">
              {product.cta} <ArrowRight size={15} />
            </Link>
          )}
          <Link to={`/productos#${product.key}`} className="nx-focus self-center text-[13px] font-semibold whitespace-nowrap inline-flex items-center gap-1 hover:gap-2 transition-all" style={{ color: "var(--nx-fg-2)" }}>
            {f.detail} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Journey() {
  const { t, lang } = useI18n();
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const h = t.hero;
  const story = t.home.story;
  const products = t.ecosystem.products;
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  // Hero
  const heroO = useTransform(p, [0, 0.05], [1, 0]);
  const heroY = useTransform(p, [0, 0.08], [0, -140]);
  const heroBlur = useTransform(p, [0, 0.06], ["blur(0px)", "blur(10px)"]);
  const [heroLive, setHeroLive] = useState(true);
  const [famLive, setFamLive] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    setHeroLive(v < 0.04);
    setFamLive(v > S1 + 0.04);
  });
  const fieldO = useTransform(p, [0, 0.12, 0.85, 1], [1, 0.45, 0.45, 0.2]);

  // Alto de la ventana, para centrar el marco junto al texto
  const [vh, setVh] = useState(() => (typeof window !== "undefined" ? window.innerHeight : 900));
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const frameHpx = desktop ? Math.min(600, vh * 0.66) : Math.min(420, vh * 0.52);
  const SS = 0.66; // escala del marco durante los pasos
  const centerY = vh / 2 - (frameHpx * SS) / 2 - 76;

  // Marco: trayectoria continua por toda la escena
  const pts = [0, 0.1, 0.16, S1, 0.9];
  const frameX = useTransform(p, pts, desktop ? ["0%", "0%", "25%", "25%", "0%"] : ["0%", "0%", "0%", "0%", "0%"]);
  const frameY = useTransform(p, pts, desktop ? [vh * 0.62, vh * 0.04, centerY, centerY, vh * 0.1] : [vh * 0.58, vh * 0.26, vh * 0.26, vh * 0.26, vh * 0.26]);
  const frameS = useTransform(p, pts, desktop ? [0.92, 1, SS, SS, 0.4] : [0.95, 1, 1, 1, 0.5]);
  const frameRX = useTransform(p, [0, 0.1], [reduce ? 0 : 26, 0]);
  const wobble = useMemo(() => {
    const k = [0.16];
    for (let i = 0; i < STEPS; i++) k.push(S0 + (i + 0.5) * SEG);
    k.push(S1);
    return k;
  }, []);
  const frameRY = useTransform(p, wobble, [0, -7, 6, -6, 6, -7, 0].map((v) => (reduce || !desktop ? 0 : v)));
  const frameO = useTransform(p, [0.8, 0.86], [1, 0]);

  // Paso local 0..1 de cada tramo
  const t0 = useTransform(p, seg(0), [0, 1]);
  const t1 = useTransform(p, seg(1), [0, 1]);
  const t2 = useTransform(p, seg(2), [0, 1]);
  const t3 = useTransform(p, seg(3), [0, 1]);
  const tl = [t0, t1, t2, t3];

  // Texto lateral
  const textO = useTransform(p, [0.1, 0.15, S1 - 0.02, S1 + 0.02], [0, 1, 1, 0]);
  // Cierre: tres productos
  const famO = useTransform(p, [0.8, 0.86], [0, 1]);
  const famY = useTransform(p, [0.8, 0.88], [30, 0]);

  // Barra de progreso de los pasos
  const stepsBar = useTransform(p, [S0, S1], ["0%", "100%"]);

  const submit = (e) => {
    e.preventDefault();
    navigate(`/contacto${email ? `?email=${encodeURIComponent(email.trim())}` : ""}`);
  };

  const steps = story.steps;
  const frameW = desktop ? "min(1080px, 86vw)" : "92vw";
  const frameH = desktop ? "min(600px, 66vh)" : "min(420px, 52vh)";
  const fk = desktop ? SS : 1.9;

  return (
    <section id="inicio" ref={ref} className="relative -mt-[76px]" style={{ height: "900vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        {/* Fondo */}
        <motion.div className="absolute inset-0 nx-hero-mask" style={{ opacity: fieldO }} aria-hidden="true">
          <DataField />
        </motion.div>
        <div className="nx-aurora nx-aurora-strong" aria-hidden="true" />

        {/* Hero */}
        <motion.div
          className={`absolute inset-x-0 top-0 pt-[96px] sm:pt-[118px] ${heroLive ? "z-[60]" : "z-20"}`}
          style={{ opacity: heroO, y: heroY, filter: heroBlur, pointerEvents: heroLive ? "auto" : "none" }}
        >
          <div className="nx-wrap text-center">
            <div className="nx-eyebrow justify-center mb-5">
              <i className="w-2 h-2 rounded-full" style={{ background: "#D4F25F", boxShadow: "0 0 0 4px rgba(212,242,95,.16)" }} />
              <b>{h.pill2}</b>
            </div>
            <h1 className="nx-h1 nx-hero-title mx-auto">
              <span className="block">{h.title1}</span>
              <span className="block nx-grad">{h.titleHighlight}</span>
            </h1>
            <p className="nx-lead nx-hero-lead mx-auto mt-5">{t.home.hero.short}</p>
            <form onSubmit={submit} className="nx-hero-form mt-8 mx-auto max-w-[620px] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-[28px] sm:rounded-full p-2">
              <label htmlFor="hero-email" className="sr-only">Email</label>
              <input
                id="hero-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.home.final.placeholder}
                className="flex-1 min-w-0 bg-transparent outline-none px-4 py-3 text-[16px] text-center sm:text-left"
                style={{ color: "var(--nx-fg)" }}
              />
              <button type="submit" className="nx-btn nx-btn-primary nx-hero-cta nx-focus shrink-0">
                {t.home.final.button}
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Texto de los pasos */}
        <motion.div
          className="absolute z-10 inset-x-0 top-[96px] lg:top-0 lg:bottom-0 lg:flex lg:items-center pointer-events-none"
          style={{ opacity: textO }}
        >
          <div className="nx-wrap w-full">
            <div className="relative lg:w-[38%] h-[200px] lg:h-[340px]">
              {steps.map((s, i) => (
                <StepText key={s.k} p={p} i={i} step={s} n={steps.length} />
              ))}
            </div>
            <div className="hidden lg:block lg:w-[38%] mt-4 h-1 rounded-full overflow-hidden" style={{ background: "var(--nx-line)" }}>
              <motion.div className="h-full rounded-full" style={{ width: stepsBar, background: "var(--nx-btn)" }} />
            </div>
          </div>
        </motion.div>

        {/* El marco que se transforma */}
        <div className="absolute inset-x-0 top-[76px] bottom-0 flex justify-center pointer-events-none" style={{ perspective: 1600 }}>
          <motion.div
            className="relative nx-panel nx-app !rounded-[22px] pointer-events-auto"
            style={{
              width: frameW,
              height: frameH,
              x: frameX,
              y: frameY,
              scale: frameS,
              rotateX: frameRX,
              rotateY: frameRY,
              opacity: frameO,
              transformOrigin: "50% 0%",
            }}
          >
            <Wipe p={p} range={[-1, S0]} first>
              <Fit k={desktop ? 1 : 2.1}>
                <div className="h-full overflow-hidden">
                  <DataScreen lang={lang} />
                </div>
              </Fit>
            </Wipe>
            <Wipe p={p} range={seg(0)}><Fit k={fk}><StepErp t={tl[0]} en={en} /></Fit></Wipe>
            <Wipe p={p} range={seg(1)}><Fit k={fk}><StepData t={tl[1]} en={en} locale={locale} /></Fit></Wipe>
            <Wipe p={p} range={seg(2)}><Fit k={desktop ? 1 : 2.1}><StepReporting t={tl[2]} lang={lang} /></Fit></Wipe>
            <Wipe p={p} range={seg(3)} last><Fit k={fk}><StepBoard t={tl[3]} en={en} /></Fit></Wipe>
          </motion.div>
        </div>

        {/* El marco se divide en los tres productos */}
        <motion.div className="absolute inset-0 z-30 flex flex-col justify-center pt-[72px] lg:pt-0 pointer-events-none" style={{ opacity: famO, y: famY }}>
          <div className="nx-wrap w-full" style={{ pointerEvents: famLive ? "auto" : "none" }} aria-hidden={!famLive}>
            <div className="text-center mb-4 sm:mb-8">
              <div className="nx-eyebrow justify-center"><b>{t.home.family.tag}</b></div>
              <h2 className="nx-h2 mt-3 mx-auto !text-[clamp(26px,4vw,52px)]">{t.home.family.title}</h2>
            </div>
            <div className="flex xl:grid xl:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto xl:overflow-visible snap-x snap-mandatory -mx-4 px-4 xl:mx-0 xl:px-0 pb-2 xl:pb-0 [scrollbar-width:none]">
              {products.map((pr, i) => (
                <ProductCard key={pr.key} p={p} i={i} n={products.length} product={pr} f={t.home.family} en={en} locale={locale} desktop={desktop} />
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
