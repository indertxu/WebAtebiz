import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "./fx";

/*
  Movimiento de marca. Dos gestos salidos del logo:
  - la inclinación de −12° de la palabra ATEBIZ, que se endereza al llegar;
  - el corte ascendente, que separa y revela.
  Nada se oculta con máscaras de línea: así ninguna letra (g, p, j…) sale cortada.
*/

const PUNCT = /^[.,;:!?…]/;

/* parts: [[texto, acento?], …]. La puntuación se pega siempre a la palabra anterior. */
function toWords(parts) {
  const words = [];
  parts.filter((x) => x && x[0]).forEach(([text, accent]) => {
    text.split(" ").filter(Boolean).forEach((w, i) => {
      if (i === 0 && words.length && PUNCT.test(w)) words[words.length - 1].push([w, accent]);
      else words.push([[w, accent]]);
    });
  });
  return words;
}

export function Words({ as = "h2", parts, className = "", style, delay = 0, now = false }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const words = toWords(parts);
  const go = now ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.3 } };
  return (
    <Comp className={className} style={style} initial={reduce ? false : "hidden"} {...go} transition={{ staggerChildren: 0.055, delayChildren: delay }}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.45em", skewX: -12 },
              show: { opacity: 1, y: 0, skewX: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {w.map(([txt, accent], k) => (accent ? <span key={k} className="nx-grad">{txt}</span> : txt))}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Comp>
  );
}

/* Solo anima mientras se ve: devuelve [ref, enPantalla] */
export function useLive(margin = "0px") {
  const ref = useRef(null);
  const live = useInView(ref, { margin });
  return [ref, live];
}

/* Reloj de 0 a 1 que se repite cada `ms` mientras `on` */
export function useLoop(ms, on = true) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce || !on) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      setV(((now - t0) % ms) / ms);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ms, on, reduce]);
  return v;
}

export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const part = (v, a, b) => clamp01((v - a) / (b - a));
