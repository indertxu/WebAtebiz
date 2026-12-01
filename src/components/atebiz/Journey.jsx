import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Database } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRODUCT_LINKS } from "@/lib/i18n-translations";
import { ReportingScreen } from "./AppScreens";
import DataField from "./DataField";
import { Magnetic, RotatingTypewriter } from "./fx";
import Cube, { PRODUCT_TO_FACE } from "./Cube";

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
const STEPS = 5;
const SEG = (S1 - S0) / STEPS;
const seg = (i) => [S0 + i * SEG, S0 + (i + 1) * SEG];

function useMedia(query) {
  const get = () => typeof window !== "undefined" && window.matchMedia(query).matches;
  const [m, setM] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}

/* Número que sigue a un valor de 0 a 1 */
function useScrubNumber(t, to, { decimals = 0, locale = "es-ES" } = {}) {
  return useTransform(t, (v) => (Math.max(0, Math.min(1, v)) * to).toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
}

/* ---------- Visuales de cada paso (todo depende de t ∈ [0,1]) ---------- */

function PanelHead({ title, tag }) {
  return (
    <div className="flex items-center gap-2 px-5 py-3.5 text-[13px] font-semibold" style={{ borderBottom: "1px solid var(--nx-panel-block-line)", color: "var(--nx-panel-fg)" }}>
      <img src="/logo.png" alt="" width="20" height="20" />
      {title}
      <span className="nx-panel-tag nx-live">{tag}</span>
    </div>
  );
}

function StepErp({ t, en, locale }) {
  const rows = useScrubNumber(t, 353731, { locale });
  const sources = [
    ["Business Central", "Norvia Iberia · UK", 0.0],
    ["PostgreSQL", "Norvia México", 0.15],
    ["Supabase", "Norvia Retail", 0.3],
  ];
  return (
    <div className="h-full flex flex-col">
      <PanelHead title={en ? "Sources" : "Orígenes"} tag={en ? "read-only" : "solo lectura"} />
      <div className="flex-1 grid grid-cols-[minmax(0,1fr)_120px_minmax(0,0.9fr)] items-center gap-2 p-5 sm:p-7">
        <div className="grid gap-3">
          {sources.map(([n, s, d]) => (
            <SourceTile key={n} t={t} name={n} sub={s} delay={d} />
          ))}
        </div>
        <svg viewBox="0 0 120 240" className="w-full h-[70%]" aria-hidden="true">
          {[40, 120, 200].map((y, i) => (
            <Wire key={y} t={t} y={y} i={i} />
          ))}
        </svg>
        <div className="nx-pb !p-4 grid gap-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: "var(--nx-panel-fg)" }}>
            <Database size={15} style={{ color: "var(--nx-accent)" }} /> Next Data
          </div>
          <div className="nx-lbl">{en ? "Rows read" : "Filas leídas"}</div>
          <motion.div className="nx-big">{rows}</motion.div>
        </div>
      </div>
    </div>
  );
}

function Wire({ t, y, i }) {
  const pathLength = useTransform(t, [0.1 + i * 0.12, 0.55 + i * 0.12], [0, 1]);
  return <motion.path d={`M0 ${y} C60 ${y} 60 120 120 120`} fill="none" stroke="var(--nx-accent)" strokeWidth="2" style={{ pathLength }} />;
}

function SourceTile({ t, name, sub, delay }) {
  const on = useTransform(t, [delay, delay + 0.25], [0.35, 1]);
  const x = useTransform(t, [delay, delay + 0.25], [-16, 0]);
  return (
    <motion.div className="nx-pb !p-3.5 flex items-center gap-3" style={{ opacity: on, x }}>
      <Database size={16} style={{ color: "var(--nx-accent)" }} />
      <div className="min-w-0">
        <div className="text-[14px] font-semibold truncate" style={{ color: "var(--nx-panel-fg)" }}>{name}</div>
        <div className="font-mono text-[11px] truncate" style={{ color: "var(--nx-panel-fg-3)" }}>{sub}</div>
      </div>
      <motion.span className="ml-auto w-2 h-2 rounded-full" style={{ background: "var(--nx-accent)", opacity: on }} />
    </motion.div>
  );
}

function Layer({ t, from, to, label, sub, color, value, locale }) {
  const w = useTransform(t, [from, to], ["0%", "100%"]);
  const n = useScrubNumber(useTransform(t, [from, to], [0, 1]), value, { locale });
  return (
    <div className="nx-pb !p-4 grid gap-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <i className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
          <span className="nx-lbl" style={{ color: "var(--nx-panel-fg-2)" }}>{label}</span>
          <span className="text-[12.5px] hidden sm:inline" style={{ color: "var(--nx-panel-fg-3)" }}>{sub}</span>
        </span>
        <motion.span className="font-mono text-[14px]" style={{ color: "var(--nx-panel-fg)" }}>{n}</motion.span>
      </div>
      <div className="nx-bar !h-2.5">
        <motion.i style={{ width: w, background: color }} />
      </div>
    </div>
  );
}

function StepData({ t, en, locale }) {
  const aside = useScrubNumber(useTransform(t, [0.45, 0.85], [0, 1]), 1204, { locale });
  return (
    <div className="h-full flex flex-col">
      <PanelHead title="Next Data" tag="bronze · silver · gold" />
      <div className="flex-1 grid gap-3 content-center p-5 sm:p-7">
        <Layer t={t} from={0} to={0.35} label="BRONZE" sub={en ? "As the ERP delivered it" : "Tal cual lo dio el ERP"} color="#D89A6A" value={353731} locale={locale} />
        <Layer t={t} from={0.25} to={0.6} label="SILVER" sub={en ? "Clean and checked" : "Limpio y comprobado"} color="#C9D6D1" value={352527} locale={locale} />
        <Layer t={t} from={0.5} to={0.85} label="GOLD" sub={en ? "With the group's rules" : "Con las reglas del grupo"} color="#E9C25A" value={352527} locale={locale} />
        <div className="flex items-center justify-between text-[13px] px-1" style={{ color: "var(--nx-panel-fg-2)" }}>
          <span>{en ? "Set aside with reason" : "Apartadas con motivo"}</span>
          <motion.span className="font-mono" style={{ color: "var(--nx-warn)" }}>{aside}</motion.span>
        </div>
      </div>
    </div>
  );
}

const COMPANIES = ["IBE", "UK", "MEX", "RET", "INC", "DK"];

function Company({ t, i, label }) {
  const a = (i / COMPANIES.length) * Math.PI * 2 - Math.PI / 2;
  const x = useTransform(t, [0.1, 0.7], [Math.cos(a) * 150, 0]);
  const y = useTransform(t, [0.1, 0.7], [Math.sin(a) * 110, 0]);
  const scale = useTransform(t, [0.55, 0.75], [1, 0.3]);
  const opacity = useTransform(t, [0.6, 0.78], [1, 0]);
  return (
    <motion.span
      className="absolute left-1/2 top-1/2 -ml-8 -mt-5 w-16 h-10 rounded-[10px] grid place-items-center font-mono text-[12px]"
      style={{ x, y, scale, opacity, background: "var(--nx-pill-bg)", color: "var(--nx-pill-fg)", border: "1px solid var(--nx-panel-block-line)" }}
    >
      {label}
    </motion.span>
  );
}

function StepKonso({ t, en }) {
  const core = useTransform(t, [0.6, 0.85], [0.4, 1]);
  const coreO = useTransform(t, [0.55, 0.8], [0, 1]);
  const elim = useScrubNumber(useTransform(t, [0.4, 0.9], [0, 1]), 14);
  return (
    <div className="h-full flex flex-col">
      <PanelHead title="Konsolidator" tag={en ? "consolidation" : "consolidación"} />
      <div className="relative flex-1 min-h-[220px]">
        {COMPANIES.map((c, i) => (
          <Company key={c} t={t} i={i} label={c} />
        ))}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 nx-pb !p-4 text-center w-[220px]"
          style={{ scale: core, opacity: coreO, borderColor: "var(--nx-accent)" }}
        >
          <div className="nx-lbl">{en ? "Group · consolidated" : "Grupo · consolidado"}</div>
          <div className="nx-big mt-1">67,9 M €</div>
          <div className="text-[12px] mt-1" style={{ color: "var(--nx-panel-fg-2)" }}>
            <motion.span>{elim}</motion.span> {en ? "intercompany eliminations" : "eliminaciones intragrupo"}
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
  const x = useTransform(t, [0.1, 0.7], [0, (i - 1.5) * 120]);
  const y = useTransform(t, [0.1, 0.7], [i * -4, Math.abs(i - 1.5) * 14]);
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -ml-[110px] -mt-[70px] w-[220px] h-[140px] rounded-[12px] p-3 grid content-between"
      style={{ rotate: rot, x, y, background: "var(--nx-card)", border: "1px solid var(--nx-line-2)", boxShadow: "var(--nx-shadow-focus)", zIndex: i }}
    >
      <div className="text-[11px] font-semibold" style={{ color: "var(--nx-fg)" }}>{title}</div>
      {children}
    </motion.div>
  );
}

function StepBoard({ t, en }) {
  const done = useTransform(t, [0.75, 0.9], [0, 1]);
  const titles = en ? ["Group P&L", "Cash flow", "KPIs by company", "Balance sheet"] : ["Cuenta de resultados", "Flujo de caja", "KPIs por sociedad", "Balance"];
  return (
    <div className="h-full flex flex-col">
      <PanelHead title={en ? "Board pack · December" : "Pack del consejo · diciembre"} tag=".pptx" />
      <div className="relative flex-1 min-h-[240px]">
        {titles.map((ti, i) => (
          <Slide key={ti} t={t} i={i} title={ti}>
            <div className="grid grid-cols-4 items-end gap-1 h-[60px]">
              {[40, 65, 52, 80].map((h, k) => (
                <i key={k} className="rounded-sm" style={{ height: `${((h + i * 7) % 90) + 10}%`, background: k === 3 ? "var(--nx-accent)" : "var(--nx-line-2)" }} />
              ))}
            </div>
          </Slide>
        ))}
        <motion.div
          className="absolute left-1/2 bottom-5 -translate-x-1/2 nx-chip !py-2 !px-3 !text-[12px]"
          style={{ opacity: done }}
        >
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
      <p className="nx-lead mt-4 !text-[16.5px] !max-w-[46ch]">{step.desc}</p>
    </motion.div>
  );
}

/* Contenido del marco para el paso i: aparece y desaparece cruzándose con el siguiente */
function FrameLayer({ p, range, children }) {
  const [a, b] = range;
  const opacity = useTransform(p, [a - 0.015, a + 0.015, b - 0.015, b + 0.015], [0, 1, 1, 0]);
  const scale = useTransform(p, [a - 0.015, a + 0.015, b - 0.015, b + 0.015], [0.96, 1, 1, 1.03]);
  const filter = useTransform(p, [a - 0.015, a + 0.015, b - 0.015, b + 0.015], ["blur(6px)", "blur(0px)", "blur(0px)", "blur(6px)"]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity, scale, filter }}>
      {children}
    </motion.div>
  );
}

/* Tarjeta de producto en la que se divide el marco */
function ProductCard({ p, i, product, f }) {
  const x = useTransform(p, [0.8, 0.9], [`${(1 - i) * 104}%`, "0%"]);
  const scale = useTransform(p, [0.8, 0.9], [0.7, 1]);
  const opacity = useTransform(p, [0.79, 0.84], [0, 1]);
  const web = PRODUCT_LINKS[product.key]?.web;
  return (
    <motion.article className="nx-card p-5 sm:p-6 flex flex-col min-w-0" style={{ x, scale, opacity, boxShadow: "var(--nx-shadow-focus)" }}>
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 shrink-0">
          <Cube active={PRODUCT_TO_FACE[product.key]} className="w-full h-full" label={product.name} />
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold text-[19px] tracking-tight" style={{ color: "var(--nx-fg)" }}>{product.name}</h3>
          <div className="font-mono text-[11px] uppercase tracking-[0.06em] nx-muted truncate">{product.category}</div>
        </div>
      </div>
      <p className="font-semibold text-[15.5px] mt-4 leading-snug nx-grad">{product.headline}</p>
      <p className="nx-body text-[14px] mt-2 hidden sm:block">{product.desc}</p>
      <div className="mt-auto pt-5 flex flex-wrap gap-2">
        {web ? (
          <a href={web} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn-primary nx-btn-sm nx-focus">
            {product.cta} <ArrowUpRight size={14} />
          </a>
        ) : (
          <Link to="/contacto" className="nx-btn nx-btn-primary nx-btn-sm nx-focus">
            {product.cta} <ArrowRight size={14} />
          </Link>
        )}
        <Link to={`/productos#${product.key}`} className="nx-btn nx-btn-ghost nx-btn-sm nx-focus">{f.detail}</Link>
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
  useMotionValueEvent(p, "change", (v) => setHeroLive(v < 0.04));
  const fieldO = useTransform(p, [0, 0.12, 0.85, 1], [1, 0.45, 0.45, 0.2]);

  // Marco: trayectoria continua por toda la escena
  const pts = [0, 0.1, 0.16, S1, 0.9];
  const frameX = useTransform(p, pts, desktop ? ["0%", "0%", "25%", "25%", "0%"] : ["0%", "0%", "0%", "0%", "0%"]);
  const frameY = useTransform(p, pts, desktop ? ["62vh", "4vh", "9vh", "9vh", "10vh"] : ["58vh", "26vh", "26vh", "26vh", "26vh"]);
  const frameS = useTransform(p, pts, desktop ? [0.92, 1, 0.66, 0.66, 0.4] : [0.95, 1, 1, 1, 0.5]);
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
  const t4 = useTransform(p, seg(4), [0, 1]);
  const tl = [t0, t1, t2, t3, t4];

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
          className="absolute inset-x-0 top-0 z-20 pt-[96px] sm:pt-[118px]"
          style={{ opacity: heroO, y: heroY, filter: heroBlur, pointerEvents: heroLive ? "auto" : "none" }}
        >
          <div className="nx-wrap text-center">
            <h1 className="nx-h1 mx-auto max-w-[1000px] !text-[clamp(38px,6vw,82px)]">
              <span className="block">{h.title1}</span>
              <span className="block nx-grad min-h-[1.05em]">
                <RotatingTypewriter key={lang} texts={t.home.hero.rotate} startDelay={700} />
              </span>
            </h1>
            <p className="nx-lead mx-auto mt-5 !max-w-[600px]">{t.home.hero.short}</p>
            <form onSubmit={submit} className="mt-7 mx-auto max-w-[600px] flex flex-wrap sm:flex-nowrap items-center gap-2 nx-glass rounded-full p-1.5">
              <label htmlFor="hero-email" className="sr-only">Email</label>
              <input
                id="hero-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.home.final.placeholder}
                className="flex-1 min-w-0 bg-transparent outline-none px-4 py-2.5 text-[15.5px]"
                style={{ color: "var(--nx-fg)" }}
              />
              <Magnetic>
                <button type="submit" className="nx-btn nx-btn-primary nx-focus !py-3 shrink-0">
                  {t.home.final.button}
                  <ArrowRight size={17} />
                </button>
              </Magnetic>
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
            className="relative nx-panel !rounded-[22px] pointer-events-auto"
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
            <FrameLayer p={p} range={[-1, 0.15]}>
              <div className="h-full overflow-hidden">
                <ReportingScreen lang={lang} />
              </div>
            </FrameLayer>
            <FrameLayer p={p} range={seg(0)}><StepErp t={tl[0]} en={en} locale={locale} /></FrameLayer>
            <FrameLayer p={p} range={seg(1)}><StepData t={tl[1]} en={en} locale={locale} /></FrameLayer>
            <FrameLayer p={p} range={seg(2)}><StepKonso t={tl[2]} en={en} /></FrameLayer>
            <FrameLayer p={p} range={seg(3)}><StepReporting t={tl[3]} lang={lang} /></FrameLayer>
            <FrameLayer p={p} range={[seg(4)[0], 2]}><StepBoard t={tl[4]} en={en} /></FrameLayer>
          </motion.div>
        </div>

        {/* El marco se divide en los tres productos */}
        <motion.div className="absolute inset-0 z-30 flex flex-col justify-center pointer-events-none" style={{ opacity: famO, y: famY }}>
          <div className="nx-wrap w-full pointer-events-auto" style={{ pointerEvents: "auto" }}>
            <div className="text-center mb-8">
              <div className="nx-eyebrow justify-center"><b>{t.home.family.tag}</b></div>
              <h2 className="nx-h2 mt-3 mx-auto">{t.home.family.title}</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-3 sm:gap-4">
              {products.map((pr, i) => (
                <ProductCard key={pr.key} p={p} i={i} product={pr} f={t.home.family} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Pista de scroll */}
        <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] nx-muted" style={{ opacity: heroO }} aria-hidden="true">
          {t.home.scroll}
          <span className="relative block w-px h-10 overflow-hidden" style={{ background: "var(--nx-line)" }}>
            <span className="absolute inset-0 nx-scroll-cue" style={{ background: "var(--nx-accent)" }} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
