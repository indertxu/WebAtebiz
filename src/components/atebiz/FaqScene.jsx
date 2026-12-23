import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { EASE } from "./fx";
import { Words } from "./kinetic";

/* El punto del interrogante salta a la pregunta que abres */
export function Faq() {
  const { t } = useI18n();
  const f = t.home.faq;
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  return (
    <section id="preguntas" className="relative nx-scene">
      <div className="nx-wrap w-full grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-8 lg:gap-16 items-center">
        <div className="relative">
          <div className="nx-eyebrow"><b>{f.tag}</b></div>
          <Words className="nx-h2 mt-4 max-w-[12ch]" parts={[[f.title]]} />
          <Link to="/contacto" className="nx-btn nx-btn-ghost nx-focus mt-7">{t.navbar.hablar} <ArrowRight size={16} /></Link>
          <svg viewBox="0 0 160 220" className="hidden lg:block w-[170px] mt-10" style={{ overflow: "visible" }} aria-hidden="true">
            <motion.path
              d="M28 62 C28 26 54 12 82 12 C114 12 136 32 136 62 C136 104 82 102 82 146"
              fill="none" stroke="var(--nx-fg)" strokeWidth="25"
              initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: EASE }}
            />
            <motion.circle
              key={open} cx="82" cy="196" r="17" fill={open === -1 ? "#12B98A" : "#D4F25F"}
              stroke="var(--nx-fg)" strokeWidth="0"
              initial={reduce ? false : { cy: 176, scaleX: 0.85, scaleY: 1.15 }} animate={{ cy: 196, scaleX: 1, scaleY: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 10 }}
            />
          </svg>
        </div>
        <div style={{ borderTop: "1px solid var(--nx-line-2)" }}>
          {f.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.div
                key={it.q}
                style={{ borderBottom: "1px solid var(--nx-line-2)" }}
                initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
              >
                <h3>
                  <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} aria-controls={`faq-${i}`} className="nx-focus group w-full flex items-center gap-4 text-left py-[18px] sm:py-[22px]">
                    <span className="relative w-5 h-5 shrink-0 grid place-items-center">
                      <i className="w-2 h-2 rounded-full transition-transform group-hover:scale-150" style={{ background: "var(--nx-line-2)" }} />
                      {on && <motion.i layoutId="faq-dot" className="absolute inset-0 rounded-full" style={{ background: "#D4F25F", boxShadow: "0 0 0 1.5px #0A3527" }} transition={{ type: "spring", stiffness: 330, damping: 24 }} />}
                    </span>
                    <span className="font-semibold text-[18px] sm:text-[21px] tracking-[-0.025em] leading-snug transition-transform duration-300 group-hover:translate-x-1" style={{ fontFamily: "var(--font-heading)", color: "var(--nx-fg)" }}>{it.q}</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`faq-${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                      <p className="nx-body text-[16px] pl-9 pb-6 max-w-[62ch]">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
