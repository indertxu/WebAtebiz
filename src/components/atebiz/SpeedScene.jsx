import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { EASE, Reveal } from "./fx";
import { Instrument } from "./Instruments";
import { Words } from "./kinetic";

/* Cada métrica con su propio instrumento, en bloques de color de marca */
const TILES = [
  { cls: "lg:col-span-7 nx-tile-black", art: "w-[150px] h-[150px] sm:w-[190px] sm:h-[190px]", from: -40 },
  { cls: "lg:col-span-5 nx-tile-light", art: "h-[92px] sm:h-[108px]", stack: true, from: 40 },
  { cls: "lg:col-span-5 nx-tile-lima", art: "h-[92px] sm:h-[108px]", stack: true, from: -40 },
  { cls: "lg:col-span-7 nx-tile-bosque", art: "w-[230px] h-[150px] sm:w-[300px] sm:h-[182px]", from: 40 },
];

export function SpeedBand() {
  const { t, lang } = useI18n();
  const v = t.velocity;
  const sp = t.home.speed;
  const reduce = useReducedMotion();
  return (
    <section id="velocidad-home" className="relative nx-scene">
      <div className="nx-wrap w-full">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="nx-eyebrow"><b>{sp.tag}</b></div>
            <Words className="nx-h2 mt-3 max-w-[19ch]" parts={[[sp.title]]} />
          </div>
          <Reveal y={16}>
            <Link to="/velocidad" className="nx-btn nx-btn-ghost nx-focus">{sp.cta} <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <div className="mt-6 lg:mt-7 grid lg:grid-cols-12 gap-3 sm:gap-4">
          {v.metrics.map((m, i) => {
            const T = TILES[i];
            return (
              <motion.article
                key={m.title}
                className={`nx-tile rounded-[24px] p-5 sm:p-6 min-w-0 ${T.cls}`}
                initial={reduce ? false : { opacity: 0, x: T.from, skewX: -4 }}
                whileInView={{ opacity: 1, x: 0, skewX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.1 }}
              >
                <Instrument i={i} lang={lang}>
                  {(figure, draw) => {
                    const fig = <div className="nx-num font-bold tracking-[-0.05em] leading-[1.05] text-[clamp(46px,4.8vw,68px)] whitespace-nowrap" style={{ fontFamily: "var(--font-heading)" }}>{figure}</div>;
                    const text = (
                      <>
                        <h3 className="font-semibold text-[18px] tracking-[-0.02em] mt-1">{m.title}</h3>
                        <p className="text-[14px] mt-1.5 leading-relaxed max-w-[46ch]" style={{ opacity: 0.85 }}>{m.desc}</p>
                      </>
                    );
                    return T.stack ? (
                      <div className="h-full flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-5">
                          <span className="shrink-0 min-w-[2.6em] text-[clamp(46px,4.8vw,68px)]">{fig}</span>
                          <div className={`flex-1 min-w-0 max-w-[270px] ${T.art}`}>{draw}</div>
                        </div>
                        <div>{text}</div>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-between gap-4">
                        <div className="min-w-0">{fig}{text}</div>
                        <div className={`shrink-0 hidden min-[480px]:block ${T.art}`}>{draw}</div>
                      </div>
                    );
                  }}
                </Instrument>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
