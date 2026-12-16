import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Database, FileText, Layers } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { APP_SCREENS } from "./AppScreens";
import DataField from "./DataField";
import { CountUp, EASE, Magnetic, RotatingTypewriter } from "./fx";

const ORDER = ["next-reporting", "next-data", "next-management"];
const STATS = [
  { to: 4.2, d: 1, s: "s" },
  { to: 99.9, d: 1, s: "%" },
  { to: 1.2, d: 1, p: "+", s: "k" },
];

/* Tarjeta flotante alrededor de la consola */
function Float({ className = "", delay = 0, children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute z-20 hidden lg:block nx-glass rounded-[16px] p-3.5 w-[250px] ${className}`}
      style={{ boxShadow: "var(--nx-shadow-focus)" }}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Consola del grupo: las pantallas reales de cada producto, rotando */
function GroupConsole() {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();
  const products = t.ecosystem.products;
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (reduce || hover) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % ORDER.length), 6000);
    return () => clearInterval(id);
  }, [reduce, hover]);

  // La consola se endereza al hacer scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);

  const key = ORDER[idx];
  const Screen = APP_SCREENS[key];
  const en = lang === "en";

  return (
    <div ref={ref} className="relative mt-12 lg:mt-14" style={{ perspective: 1600 }}>
      <motion.div style={{ rotateX, scale, transformOrigin: "50% 0%" }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        {/* Pestañas de producto */}
        <div className="flex justify-center mb-4">
          <div role="tablist" aria-label="Productos" className="nx-glass inline-flex p-1 rounded-full">
            {ORDER.map((k, i) => {
              const p = products.find((x) => x.key === k);
              const on = i === idx;
              return (
                <button
                  key={k}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => setIdx(i)}
                  className="nx-focus relative px-3 sm:px-4 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-medium whitespace-nowrap transition-colors"
                  style={{ color: on ? "var(--nx-btn-fg)" : "var(--nx-fg-2)" }}
                >
                  {on && (
                    <motion.span
                      layoutId="consoleTab"
                      className="absolute inset-0 rounded-full"
                      style={{ background: "var(--nx-btn)", boxShadow: "var(--nx-btn-shadow)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-x-10 -top-10 bottom-0 rounded-[40px] pointer-events-none" style={{ background: "radial-gradient(60% 50% at 50% 30%, var(--nx-aurora-1), transparent 70%)", opacity: 0.35, filter: "blur(30px)" }} aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={key}
              className="relative"
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <Screen lang={lang} />
            </motion.div>
          </AnimatePresence>

          <Float className="-left-24 xl:-left-32 top-[34%]" delay={1}>
            <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--nx-fg-3)" }}>
              <Database size={13} style={{ color: "var(--nx-accent)" }} /> Atebiz Data · {en ? "load" : "carga"}
              <span className="ml-auto font-mono">09:12</span>
            </div>
            <div className="font-semibold text-[14px] mt-1.5" style={{ color: "var(--nx-fg)" }}>Business Central → gold</div>
            <div className="flex items-center justify-between mt-2 text-[12.5px]" style={{ color: "var(--nx-fg-2)" }}>
              <span className="font-mono"><CountUp to={353731} duration={2.2} /> {en ? "rows" : "filas"}</span>
              <span className="inline-flex items-center gap-1" style={{ color: "var(--nx-accent)" }}><Check size={13} /> {en ? "balanced" : "cuadrado"}</span>
            </div>
          </Float>

          <Float className="-right-20 xl:-right-28 -top-[2%]" delay={1.2}>
            <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--nx-fg-3)" }}>
              <FileText size={13} style={{ color: "var(--nx-accent)" }} /> {en ? "Board pack" : "Pack del consejo"}
              <span className="ml-auto nx-pill nx-pill-on !text-[10px] !py-[3px] !px-[7px]">.pptx</span>
            </div>
            <div className="font-semibold text-[14px] mt-1.5" style={{ color: "var(--nx-fg)" }}>{en ? "December close · ready" : "Cierre de diciembre · listo"}</div>
            <div className="text-[12.5px] mt-1" style={{ color: "var(--nx-fg-2)" }}>{en ? "18 slides · day 5" : "18 diapositivas · día 5"}</div>
          </Float>

          <Float className="-right-16 xl:-right-24 bottom-[6%]" delay={1.4}>
            <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--nx-fg-3)" }}>
              <Layers size={13} style={{ color: "var(--nx-accent)" }} /> {en ? "Balance by company" : "Cuadre por sociedad"}
            </div>
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              {["IBE", "UK", "MEX", "RET", "INC", "DK"].map((c) => (
                <span key={c} className="rounded-[8px] px-2 py-1.5 font-mono text-[10.5px] flex justify-between" style={{ background: "var(--nx-pill-bg)", color: "var(--nx-pill-fg)" }}>
                  {c}<span>✓</span>
                </span>
              ))}
            </div>
          </Float>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useI18n();
  const h = t.hero;
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const locale = lang === "en" ? "en-GB" : "es-ES";
  const en = lang === "en";

  const submit = (e) => {
    e.preventDefault();
    navigate(`/contacto${email ? `?email=${encodeURIComponent(email.trim())}` : ""}`);
  };

  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, ease: EASE, delay: d },
  });

  return (
    <section id="inicio" className="relative -mt-[76px] pt-[96px] sm:pt-[112px] pb-10 lg:pb-16 overflow-hidden" style={{ background: "var(--nx-bg)" }}>
      <div className="absolute inset-0 nx-hero-mask" aria-hidden="true">
        <DataField />
      </div>
      <div className="nx-aurora nx-aurora-strong" aria-hidden="true" />

      <div className="nx-wrap relative z-10">
        <div className="max-w-[980px] mx-auto text-center">
          <h1 className="nx-h1 !text-[clamp(40px,6.2vw,84px)]">
            <motion.span {...fade(0.05)} className="block">{h.title1}</motion.span>
            <span className="block nx-grad min-h-[1.05em]">
              <RotatingTypewriter key={lang} texts={t.home.hero.rotate} startDelay={900} />
            </span>
          </h1>

          <motion.p {...fade(0.25)} className="nx-lead mx-auto mt-5 !max-w-[600px]">
            {t.home.hero.short}
          </motion.p>

          <motion.form {...fade(0.4)} onSubmit={submit} className="mt-8 mx-auto max-w-[620px] flex flex-wrap sm:flex-nowrap items-center gap-2 nx-glass rounded-full p-1.5">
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
          </motion.form>

        </div>

        <GroupConsole />

        <div className="mt-14 grid grid-cols-3 gap-4 max-w-[760px] mx-auto text-center">
          {h.stats.map((s, i) => (
            <div key={s.label} className="min-w-0">
              <div className="font-mono text-[clamp(22px,3vw,34px)] font-medium tracking-tight" style={{ color: "var(--nx-fg)" }}>
                <CountUp to={STATS[i].to} decimals={STATS[i].d} prefix={STATS[i].p || ""} suffix={STATS[i].s} duration={2} locale={locale} />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] mt-1 nx-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
