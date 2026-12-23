import React, { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import DataField from "./DataField";
import { Instrument } from "./Instruments";
import { Words } from "./kinetic";
import { ScrubText, scrollStageTo, useActiveIndex, useMedia, useStage } from "./morph";

/*
  /velocidad — escena fija:
    0.00–0.14  el titular sube y se queda como cabecera
    0.14–1.00  cada métrica a pantalla completa con su instrumento funcionando
*/
const A = 0.14;
const N = 4;
const SEG = (1 - A) / N;
const seg = (i) => [A + i * SEG, A + (i + 1) * SEG];
const ART = [
  "w-[min(52vw,30vh)] h-[min(52vw,30vh)] lg:w-[min(38vw,54vh)] lg:h-[min(38vw,54vh)]",
  "w-full h-[20vh] lg:h-[32vh]",
  "w-full h-[20vh] lg:h-[36vh]",
  "w-full h-[26vh] lg:h-[46vh]",
];

export default function VelocityStage() {
  const { t, lang } = useI18n();
  const v = t.velocity;
  const desktop = useMedia("(min-width: 1024px)");
  const ref = useRef(null);
  const p = useStage(ref);
  const active = useActiveIndex(p, N, A, 1);

  const hO = useTransform(p, [0.04, A - 0.02], [1, 0]);
  const hY = useTransform(p, [0, A], ["0vh", "-24vh"]);
  const stageO = useTransform(p, [0.09, A], [0, 1]);
  const stageY = useTransform(p, [0.05, A], [90, 0]);

  return (
    <section ref={ref} className="relative -mt-[76px]" style={{ height: "480vh" }} aria-label={v.tag}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        <div className="absolute inset-0 nx-hero-mask" style={{ opacity: 0.45 }} aria-hidden="true"><DataField /></div>
        <div className="nx-aurora" aria-hidden="true" />

        <motion.div className="absolute inset-0 z-20 flex flex-col justify-center pointer-events-none" style={{ opacity: hO, y: hY }}>
          <div className="nx-wrap text-center">
            <div className="nx-eyebrow justify-center"><b>{v.tag}</b></div>
            <Words as="h1" now className="nx-h1 mx-auto mt-4 max-w-[15ch] !text-[clamp(40px,7vw,104px)]" parts={[[v.title1], [v.titleHighlight, true], [v.title2]]} />
            <p className="nx-lead mx-auto mt-6 !max-w-[640px]">{v.desc}</p>
          </div>
        </motion.div>

        <motion.div className="absolute inset-0 z-10 pt-[76px]" style={{ opacity: stageO, y: stageY }}>
          <div className="nx-wrap relative h-full">
            {v.metrics.map((m, i) => (
              <ScrubText key={m.title} p={p} range={seg(i)} first={i === 0} last={i === N - 1} active={active === i} className="!inset-0 px-4 sm:px-8">
                <Instrument i={i} lang={lang} wide on={active === i}>
                  {(figure, draw) => (
                    <div className="nx-ins-page h-full grid content-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-4 lg:gap-14 items-center pb-[9vh]">
                      <div className="order-2 lg:order-1 min-w-0">
                        <div className="nx-num font-bold tracking-[-0.055em] leading-[1.08] text-[clamp(72px,13.5vw,200px)] whitespace-nowrap" style={{ fontFamily: "var(--font-heading)", color: "var(--nx-fg)" }}>{figure}</div>
                        <h2 className="nx-h3 mt-2">{m.title}</h2>
                        <p className="nx-body text-[16px] mt-3 max-w-[46ch]">{m.desc}</p>
                      </div>
                      <div className="order-1 lg:order-2 grid place-items-center min-w-0" style={{ color: "var(--nx-fg)" }}>
                        <div className={ART[i]}>{(desktop || active === i) && draw}</div>
                      </div>
                    </div>
                  )}
                </Instrument>
              </ScrubText>
            ))}
          </div>
        </motion.div>

        <motion.div className="absolute z-20 bottom-[4vh] left-1/2 -translate-x-1/2 flex" style={{ opacity: stageO }}>
          {v.metrics.map((m, i) => (
            <button key={m.title} type="button" onClick={() => scrollStageTo(ref.current, seg(i)[0] + SEG * 0.5)} aria-label={m.title} aria-current={active === i ? "step" : undefined} className="nx-focus px-1 py-3">
              <i className="block h-1.5 rounded-full transition-all duration-500" style={{ width: active === i ? 40 : 14, background: active === i ? "var(--nx-accent)" : "var(--nx-line-2)" }} />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
