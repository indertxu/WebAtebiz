import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { APP_SCREENS } from "./AppScreens";
import { ProductCta } from "./Ecosystem";
import { EASE } from "./fx";
import { Words, useLive } from "./kinetic";
import { ACCENT, MINIS } from "./Minis";
import { Fit, useMedia } from "./morph";

/* Elige un problema y la pantalla del producto entra cortando en diagonal, como el logo */

const HOLD = 4200;
const FROM = "polygon(0% 118%, 100% 100%, 100% 118%, 0% 118%)";
const TO = "polygon(0% 0%, 100% -18%, 100% 118%, 0% 118%)";

function AllProducts({ products, en, locale }) {
  return (
    <div className="h-full grid grid-cols-2 gap-3 p-4 sm:p-5">
      {products.map((p, i) => {
        const Mini = MINIS[p.key];
        return (
          <motion.div
            key={p.key}
            className={`relative rounded-[16px] overflow-hidden nx-family-mini flex flex-col ${i === 4 ? "col-span-2" : ""}`}
            style={{ "--acc": ACCENT[p.key].c }}
            initial={{ opacity: 0, y: 26, skewX: -8 }}
            animate={{ opacity: 1, y: 0, skewX: 0 }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: EASE }}
          >
            <div className="px-4 pt-2.5 text-[12.5px] font-semibold" style={{ color: "#0F2A1E" }}>{p.name}</div>
            <div className="flex-1 min-h-0"><Mini en={en} locale={locale} /></div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function Quiz() {
  const { t, lang } = useI18n();
  const en = lang === "en";
  const locale = en ? "en-GB" : "es-ES";
  const q = t.home.quiz;
  const products = t.ecosystem.products;
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");
  const [ref, live] = useLive("-30% 0px");
  const [pick, setPick] = useState(0);
  const [touched, setTouched] = useState(false);
  const auto = live && !touched && !reduce;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setPick((v) => (v + 1) % q.options.length), HOLD);
    return () => clearTimeout(id);
  }, [auto, pick, q.options.length]);

  const choose = (i) => {
    setTouched(true);
    setPick(i);
  };
  const chosen = q.options[pick].product;
  const product = products.find((p) => p.key === chosen);
  const acc = ACCENT[chosen]?.c || "#D4F25F";
  const Screen = APP_SCREENS[chosen];

  return (
    <section id="empezar" ref={ref} className="relative nx-scene">
      <div className="nx-wrap grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] gap-8 lg:gap-14 items-center">
        <div className="min-w-0">
          <div className="nx-eyebrow"><b>{q.tag}</b></div>
          <Words className="nx-h2 mt-4 max-w-[14ch]" parts={[[q.title]]} />
          <div className="mt-6 lg:mt-8" role="radiogroup" aria-label={q.title}>
            {q.options.map((o, i) => {
              const on = pick === i;
              const c = ACCENT[o.product]?.c || "#D4F25F";
              return (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => choose(i)}
                  className="nx-focus group relative w-full text-left flex items-center gap-4 py-3.5 sm:py-4"
                  style={{ borderBottom: "1px solid var(--nx-line-2)" }}
                >
                  <motion.span className="relative w-3 h-3 rounded-full shrink-0" animate={{ scale: on ? 1.25 : 0.7, backgroundColor: on ? c : "rgba(128,128,128,.4)" }} transition={{ type: "spring", stiffness: 420, damping: 22 }} />
                  <motion.span className="text-[16px] sm:text-[17px] font-semibold leading-snug" animate={{ x: on ? 6 : 0, opacity: on ? 1 : 0.62 }} transition={{ duration: 0.4, ease: EASE }} style={{ color: "var(--nx-fg)" }}>
                    {o.label}
                  </motion.span>
                  <ArrowRight size={17} className="ml-auto shrink-0 transition-all duration-300 group-hover:translate-x-1" style={{ opacity: on ? 1 : 0.35, color: "var(--nx-fg)" }} />
                  {on && (
                    <motion.i
                      key={auto ? "auto" : "fix"}
                      className="absolute left-0 -bottom-px h-[3px] w-full origin-left rounded-full"
                      style={{ background: c }}
                      initial={{ scaleX: auto ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={auto ? { duration: HOLD / 1000, ease: "linear" } : { duration: 0 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0">
          <motion.div className="relative rounded-[28px] p-3 sm:p-6" animate={{ backgroundColor: `${acc}40` }} transition={{ duration: 0.6 }}>
            <div className="relative nx-panel nx-app !rounded-[20px] overflow-hidden h-[270px] sm:h-[410px]" aria-hidden="true">
              <AnimatePresence>
                <motion.div
                  key={chosen}
                  className="absolute inset-0 nx-app-fill"
                  initial={reduce ? false : { clipPath: FROM, zIndex: 2 }}
                  animate={{ clipPath: TO, zIndex: 2 }}
                  exit={{ zIndex: 1, opacity: 0.99, transition: { duration: 0.9 } }}
                  transition={{ duration: 0.85, ease: EASE }}
                >
                  {Screen ? (
                    <Fit k={desktop ? 1.62 : 2.3}><div className="h-full overflow-hidden"><Screen lang={lang} /></div></Fit>
                  ) : (
                    <Fit k={desktop ? 1.4 : 1.9}><AllProducts products={products} en={en} locale={locale} /></Fit>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
          <div className="mt-5 min-h-[104px] sm:min-h-[92px]" aria-live={touched ? "polite" : "off"}>
            <AnimatePresence mode="wait">
              <motion.div
                key={chosen}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4"
                initial={reduce ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14, transition: { duration: 0.18 } }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="min-w-0 max-w-[44ch]">
                  <h3 className="nx-h3">{product ? product.name : q.allTitle}</h3>
                  <p className="nx-body text-[15px] mt-1.5">{product ? product.headline : t.home.family.desc}</p>
                </div>
                <div className="flex items-center gap-4">
                  {product ? <ProductCta product={product} /> : <Link to="/contacto" className="nx-btn nx-btn-primary nx-focus">{q.allCta} <ArrowRight size={16} /></Link>}
                  {product && <Link to={`/productos#${product.key}`} className="nx-link nx-focus text-[14px]">{t.home.family.detail}</Link>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
