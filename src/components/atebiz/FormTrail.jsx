import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/* El punto del logo avanza con cada campo completado y sale volando al enviar */
export default function FormTrail({ done, sent, sending }) {
  const reduce = useReducedMotion();
  const n = done.filter(Boolean).length;
  const at = sent ? 100 : (n / done.length) * 92;
  return (
    <div className="relative h-8 mt-4" aria-hidden="true">
      <span className="absolute inset-x-0 top-1/2 h-[3px] -mt-[1.5px] rounded-full" style={{ background: "var(--nx-line-2)" }} />
      <motion.span className="absolute left-0 top-1/2 h-[3px] -mt-[1.5px] rounded-full" style={{ background: "var(--nx-accent)" }} initial={false} animate={{ width: `${at}%` }} transition={{ type: "spring", stiffness: 170, damping: 22 }} />
      {done.map((_, i) => <i key={i} className="absolute top-1/2 w-2 h-2 -mt-1 -ml-1 rounded-full transition-colors duration-500" style={{ left: `${((i + 1) / done.length) * 92}%`, background: i < n ? "var(--nx-accent)" : "var(--nx-line-2)" }} />)}
      <motion.span className="absolute top-1/2 -ml-[10px] -mt-[10px] w-5 h-5 rounded-full" style={{ background: "#D4F25F", boxShadow: "0 0 0 2px #0A3527" }} initial={false}
        animate={{ left: `${at}%`, scale: sending && !reduce ? [1, 1.35, 1] : 1, y: sent && !reduce ? [0, -26, 0] : 0 }}
        transition={{ left: { type: "spring", stiffness: 170, damping: 18 }, scale: { repeat: sending ? Infinity : 0, duration: 0.7 }, y: { duration: 0.7 } }} />
    </div>
  );
}
