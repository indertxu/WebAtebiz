import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { EASE, Magnetic, Reveal } from "./fx";
import { Words, useLive } from "./kinetic";

/* Dos saldos que no coinciden; los rodillos giran hasta que cuadran */
const PAIRS = [["1284500", "1273940"], ["864210", "891705"], ["2507318", "2499086"]];

function Digit({ d, delay, reduce }) {
  return (
    <span className="relative inline-block overflow-hidden align-top" style={{ width: "0.64em", height: "1.16em" }}>
      <motion.span className="absolute inset-x-0 top-0 flex flex-col items-center" initial={false} animate={{ y: `${-d * 1.16}em` }} transition={reduce ? { duration: 0 } : { duration: 1.25, ease: [0.3, 0.9, 0.25, 1], delay }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n} className="block text-center" style={{ height: "1.16em", lineHeight: "1.16em" }}>{n}</span>)}
      </motion.span>
    </span>
  );
}

function Amount({ value, sep, reduce, label }) {
  const s = value.padStart(7, " ");
  return (
    <div className="grid justify-items-center gap-1.5">
      <div className="nx-num font-bold tracking-[-0.03em] text-[clamp(44px,6.3vw,92px)] whitespace-nowrap" style={{ fontFamily: "var(--font-heading)", lineHeight: 1.16 }}>
        {[...s].map((ch, i) => (
          <React.Fragment key={i}>
            {ch !== " " && <Digit d={+ch} delay={i * 0.07} reduce={reduce} />}
            {(i === 0 || i === 3) && ch !== " " ? <span style={{ display: "inline-block", width: "0.24em" }}>{sep}</span> : null}
          </React.Fragment>
        ))}
      </div>
      <span className="text-[14px] font-medium" style={{ color: "#BFD3C8" }}>{label}</span>
    </div>
  );
}

function Reconcile({ en }) {
  const reduce = useReducedMotion();
  const [ref, live] = useLive("0px");
  const [step, setStep] = useState(reduce ? 1 : 0); // par: descuadrado · impar: cuadrado
  useEffect(() => {
    if (!live || reduce) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % (PAIRS.length * 2)), step % 2 ? 3000 : 1900);
    return () => clearTimeout(id);
  }, [live, step, reduce]);
  const [a, b] = PAIRS[Math.floor(step / 2)];
  const ok = step % 2 === 1;
  const diff = (Math.abs(a - b)).toLocaleString(en ? "en-GB" : "es-ES");
  const sep = en ? "," : ".";
  return (
    <div ref={ref} aria-hidden="true">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-9">
        <Amount value={a} sep={sep} reduce={reduce} label="Norvia Iberia" />
        <motion.span
          className="relative w-14 h-14 lg:w-[84px] lg:h-[84px] rounded-full grid place-items-center shrink-0 lg:-mt-6"
          animate={{ backgroundColor: ok ? "#D4F25F" : "rgba(255,255,255,.12)", scale: ok && !reduce ? [1, 1.22, 1] : 1 }}
          transition={{ duration: 0.55, ease: EASE, delay: ok ? 1.25 : 0 }}
        >
          <svg viewBox="0 0 40 40" className="w-[56%] h-[56%]">
            <motion.g animate={{ stroke: ok ? "#000000" : "#FFFFFF" }} transition={{ delay: ok ? 1.25 : 0 }} strokeWidth="4.5" strokeLinecap="round">
              <path d="M7 15H33" /><path d="M7 26H33" />
              <motion.path d="M27 6L13 35" initial={false} animate={{ pathLength: ok ? 0 : 1, opacity: ok ? 0 : 1 }} transition={{ duration: 0.35, delay: ok ? 1.1 : 0.2 }} />
            </motion.g>
          </svg>
        </motion.span>
        <Amount value={ok ? a : b} sep={sep} reduce={reduce} label="Norvia UK" />
      </div>
      <div className="relative h-8 mt-4">
        <AnimatePresence mode="wait">
          <motion.div key={step} className="absolute inset-0 text-[15px] font-semibold" style={{ color: ok ? "#D4F25F" : "#fff" }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { delay: ok ? 1.3 : 0.5, duration: 0.35 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {ok ? (en ? "Reconciled. Difference: 0" : "Cuadrado. Diferencia: 0") : en ? `Difference: ${diff} €` : `Descuadre: ${diff} €`}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function FinalCall() {
  const { t, lang } = useI18n();
  const f = t.home.final;
  const en = lang === "en";
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const submit = (e) => {
    e.preventDefault();
    navigate(`/contacto${email ? `?email=${encodeURIComponent(email.trim())}` : ""}`);
  };
  return (
    <section id="hablemos" className="nx-field nx-field-bosque relative nx-scene">
      <div className="nx-wrap w-full text-center">
        <Reconcile en={en} />
        <Words className="nx-h1 mt-8 lg:mt-10 mx-auto !text-[clamp(38px,5.4vw,76px)]" parts={[[en ? "Stop reconciling by hand." : "Deja de cuadrar a mano."]]} />
        <p className="nx-lead mx-auto mt-4 !max-w-[620px]">{f.title}</p>
        <form onSubmit={submit} className="mt-8 mx-auto max-w-[580px] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-[28px] sm:rounded-full p-1.5" style={{ background: "#fff" }}>
          <label htmlFor="final-email" className="sr-only">Email</label>
          <input id="final-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={f.placeholder} className="nx-final-input flex-1 min-w-0 bg-transparent outline-none px-5 py-3 text-[16px] text-center sm:text-left" style={{ color: "#000" }} />
          <Magnetic className="w-full sm:w-auto">
            <button type="submit" className="nx-btn nx-btn-primary nx-focus !py-4 w-full sm:w-auto shrink-0">{f.button} <ArrowRight size={17} /></button>
          </Magnetic>
        </form>
        <p className="text-[13.5px] mt-4" style={{ color: "#BFD3C8" }}>{f.note}</p>
        <Reveal className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2" y={16}>
          {t.ecosystem.products.map((p) => (
            <Link key={p.key} to={`/productos#${p.key}`} className="nx-focus text-[14.5px] font-semibold underline-offset-4 hover:underline" style={{ color: "#fff" }}>{p.name}</Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
