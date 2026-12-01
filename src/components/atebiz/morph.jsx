import React, { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/*
  Piezas comunes para las escenas fijas (home y páginas interiores).
  Una escena es una sección alta con un escenario "sticky" de una pantalla;
  el scroll mueve un progreso 0..1 y todo se transforma a partir de él.
*/

export function useMedia(query) {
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

/* Progreso suavizado de una escena fija */
export function useStage(ref) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
}

/* Índice del tramo activo (para clics y estados accesibles) */
export function useActiveIndex(p, n, a = 0, b = 1) {
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => {
    const k = Math.max(0, Math.min(n - 1, Math.floor(((v - a) / (b - a)) * n)));
    setI((prev) => (prev === k ? prev : k));
  });
  return i;
}

/*
  Capa que entra "barriendo" desde abajo con una línea de luz y sale
  hundiéndose detrás de la siguiente: el contenido se convierte en otro.
*/
export function Wipe({ p, range, first = false, last = false, edge = 0.03, round = 18, children }) {
  const reduce = useReducedMotion();
  const [a, b] = range;
  const inA = first ? -2 : a - edge;
  const inB = first ? -1 : a + edge;
  const outA = last ? 2 : b - edge * 0.2;
  const outB = last ? 3 : b + edge * 1.3;
  const clipPath = useTransform(p, [inA, inB], [`inset(100% 0% 0% 0% round ${round}px)`, `inset(0% 0% 0% 0% round ${round}px)`]);
  const opacity = useTransform(p, reduce ? [inA, inB, outA, outB] : [outA, outB], reduce ? [0, 1, 1, 0] : [1, 0]);
  const scale = useTransform(p, [inA, inB, outA, outB], [1.05, 1, 1, 0.94]);
  const filter = useTransform(p, [outA, outB], ["blur(0px)", "blur(8px)"]);
  const lineY = useTransform(p, [inA, inB], ["100%", "0%"]);
  const lineO = useTransform(p, [inA, inA + edge * 0.2, inB - edge * 0.2, inB], [0, 1, 1, 0]);
  return (
    <>
      <motion.div className="absolute inset-0" style={reduce ? { opacity } : { clipPath, opacity, scale, filter }}>
        {children}
      </motion.div>
      {!first && !reduce && (
        <motion.div className="absolute inset-x-0 h-0 pointer-events-none z-10" style={{ top: lineY, opacity: lineO }} aria-hidden="true">
          <div className="absolute inset-x-[-2%] -top-px h-[2px]" style={{ background: "linear-gradient(90deg, transparent, var(--nx-accent), transparent)" }} />
          <div className="absolute inset-x-0 -top-16 h-16" style={{ background: "linear-gradient(transparent, color-mix(in srgb, var(--nx-accent) 22%, transparent))" }} />
        </motion.div>
      )}
    </>
  );
}

/* Texto que entra desde abajo y sale hacia arriba según su tramo */
export function ScrubText({ p, range, first = false, last = false, active = true, edge = 0.03, className = "", children }) {
  const [a, b] = range;
  const k = [first ? -2 : a - edge, first ? -1 : a + edge * 0.6, last ? 2 : b - edge * 0.6, last ? 3 : b + edge];
  const opacity = useTransform(p, k, [0, 1, 1, 0]);
  const y = useTransform(p, k, [44, 0, 0, -44]);
  const filter = useTransform(p, k, ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.div className={`absolute inset-x-0 top-0 ${className}`} style={{ opacity, y, filter, pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      {children}
    </motion.div>
  );
}

/* Dibuja contenido pensado para un tamaño menor y lo escala para llenar el marco */
export function Fit({ k = 1, children }) {
  if (k === 1) return children;
  return (
    <div className="absolute left-0 top-0" style={{ width: `${k * 100}%`, height: `${k * 100}%`, transform: `scale(${1 / k})`, transformOrigin: "0 0" }}>
      {children}
    </div>
  );
}

/* Salta a un punto concreto de la escena */
export function scrollStageTo(el, f) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + f * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
}
