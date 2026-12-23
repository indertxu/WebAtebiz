import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRODUCT_LINKS } from "@/lib/i18n-translations";
import { APP_SCREENS } from "./AppScreens";
import DataField from "./DataField";
import Cube, { PRODUCT_TO_FACE } from "./Cube";
import { RotatingTypewriter } from "./fx";
import { Fit, ScrubText, Wipe, scrollStageTo, useActiveIndex, useMedia, useStage } from "./morph";

/*
  /productos — escena fija:
    0.00–0.12  el titular se disuelve y la pantalla sube desde abajo hasta su sitio
    0.12–1.00  la pantalla se convierte en cada producto, con su texto al lado
*/
const A = 0.12;
const N = 5;
const SEG = (1 - A) / N;
const seg = (i) => [A + i * SEG, A + (i + 1) * SEG];

function Switcher({ products, active, onPick, p }) {
  const bar = useTransform(p, [A, 1], ["0%", "100%"]);
  const strip = useRef(null);
  useEffect(() => {
    const el = strip.current;
    const btn = el?.querySelectorAll("button")[active];
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);
  return (
    <div className="pointer-events-auto">
      <div ref={strip} className="relative max-w-full overflow-x-auto [scrollbar-width:none] -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="inline-flex gap-1 p-1 rounded-full nx-glass" role="tablist">
        {products.map((pr, i) => (
          <button
            key={pr.key}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => onPick(i)}
            className="relative nx-focus rounded-full px-2.5 sm:px-3.5 py-1.5 text-[12.5px] sm:text-[13px] whitespace-nowrap font-semibold transition-colors"
            style={{ color: active === i ? "var(--nx-btn-fg)" : "var(--nx-fg-2)" }}
          >
            {active === i && <motion.span layoutId="tour-pill" className="absolute inset-0 rounded-full" style={{ background: "var(--nx-btn)" }} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative sm:hidden">{pr.name.replace(/^Atebiz /, "")}</span>
            <span className="relative hidden sm:inline">{pr.name}</span>
          </button>
        ))}
      </div>
      </div>
      <div className="hidden lg:block mt-4 h-1 w-[min(320px,80%)] rounded-full overflow-hidden" style={{ background: "var(--nx-line)" }}>
        <motion.div className="h-full rounded-full" style={{ width: bar, background: "var(--nx-btn)" }} />
      </div>
    </div>
  );
}

function ProductText({ pr, pp, active, desktop }) {
  const links = PRODUCT_LINKS[pr.key];
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 shrink-0"><Cube active={PRODUCT_TO_FACE[pr.key]} className="w-full h-full" label={pr.name} /></span>
        <div className="min-w-0">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] nx-muted">{pr.category}</div>
          <div className={`text-[12.5px] font-semibold ${pr.key === "next-management" ? "" : "nx-live"}`} style={{ color: pr.key === "next-management" ? "var(--nx-warn)" : "var(--nx-accent)" }}>{pr.status}</div>
        </div>
      </div>
      <h2 className="nx-h2 mt-4 !text-[clamp(28px,3.6vw,50px)]">{pr.headline}</h2>
      <p className="nx-lead mt-3 sm:mt-4 !text-[15.5px] sm:!text-[16.5px] !max-w-[46ch]">{pr.desc}</p>
      {desktop && (
        <ul className="mt-5 grid gap-2 text-[14.5px]">
          {pr.features.map((f) => (
            <li key={f} className="flex items-center gap-2" style={{ color: "var(--nx-fg-2)" }}>
              <Check size={15} style={{ color: "var(--nx-accent)" }} /> {f}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
        {links.web ? (
          <a href={links.web} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1} className="nx-btn nx-btn-primary nx-btn-sm nx-focus">
            {pp.web} <ArrowUpRight size={15} />
          </a>
        ) : (
          <Link to="/contacto" tabIndex={active ? 0 : -1} className="nx-btn nx-btn-primary nx-btn-sm nx-focus">
            {pp.demo} <ArrowRight size={15} />
          </Link>
        )}
        {links.app && (
          <a href={links.app} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1} className="nx-btn nx-btn-ghost nx-btn-sm nx-focus">
            {pp.app} <ArrowUpRight size={15} />
          </a>
        )}
        <a href={`#${pr.key}`} tabIndex={active ? 0 : -1} className="nx-btn nx-btn-ghost nx-btn-sm nx-focus">
          {pp.more} ↓
        </a>
      </div>
    </>
  );
}

export default function ProductTour() {
  const { t, lang } = useI18n();
  const pp = t.productsPage;
  const products = t.ecosystem.products;
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");
  const ref = useRef(null);
  const p = useStage(ref);
  const active = useActiveIndex(p, N, A, 1);

  // Titular
  const heroO = useTransform(p, [0, 0.06], [1, 0]);
  const heroY = useTransform(p, [0, 0.08], [0, -120]);
  const heroF = useTransform(p, [0, 0.06], ["blur(0px)", "blur(10px)"]);
  const textO = useTransform(p, [0.07, A], [0, 1]);

  // Pantalla
  const pts = [0, 0.1, 1];
  const fx = useTransform(p, pts, desktop ? ["0vw", "21vw", "21vw"] : ["0vw", "0vw", "0vw"]);
  const fy = useTransform(p, pts, desktop ? ["56vh", "12vh", "12vh"] : ["62vh", "49vh", "49vh"]);
  const fs = useTransform(p, pts, [0.94, 1, 1]);
  const frx = useTransform(p, [0, 0.1], [reduce ? 0 : 24, 0]);
  const wob = useTransform(p, [A, A + SEG / 2, A + SEG * 1.5, A + SEG * 2.5, A + SEG * 3.5, 1], desktop && !reduce ? [0, -6, 6, -6, 6, 0] : [0, 0, 0, 0, 0, 0]);

  const frameW = desktop ? "min(780px, 54vw)" : "92vw";
  const frameH = desktop ? "min(500px, 60vh)" : "min(300px, 34vh)";
  const k = desktop ? 1.18 : 1.7;

  const pick = (i) => scrollStageTo(ref.current, seg(i)[0] + SEG * 0.5);

  return (
    <section ref={ref} className="relative -mt-[76px]" style={{ height: "620vh" }} aria-label={pp.tag}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "var(--nx-bg)" }}>
        <motion.div className="absolute inset-0 nx-hero-mask" style={{ opacity: 0.5 }} aria-hidden="true">
          <DataField />
        </motion.div>
        <div className="nx-aurora" aria-hidden="true" />

        {/* Titular */}
        <motion.div className="absolute inset-x-0 top-0 z-20 pt-[104px] sm:pt-[128px]" style={{ opacity: heroO, y: heroY, filter: heroF }}>
          <div className="nx-wrap text-center">
            <div className="nx-eyebrow justify-center"><b>{pp.tag}</b></div>
            <h1 className="nx-h1 mx-auto mt-4 max-w-[18ch] !text-[clamp(38px,6vw,80px)]">
              {pp.title}
              <span className="block nx-grad min-h-[1.05em]">
                <RotatingTypewriter key={lang} texts={pp.rotate} startDelay={600} />
              </span>
            </h1>
            <p className="nx-lead mx-auto mt-5 !max-w-[600px]">{pp.desc}</p>
          </div>
        </motion.div>

        {/* Texto de cada producto */}
        <motion.div className="absolute z-10 inset-x-0 top-[88px] lg:top-0 lg:bottom-0 lg:flex lg:items-center pointer-events-none" style={{ opacity: textO }}>
          <div className="nx-wrap w-full">
            <Switcher products={products} active={active} onPick={pick} p={p} />
            <div className="relative lg:w-[40%] mt-4 lg:mt-8 h-[calc(49vh-64px)] lg:h-[430px]">
              {products.map((pr, i) => (
                <ScrubText key={pr.key} p={p} range={seg(i)} first={i === 0} last={i === N - 1} active={active === i}>
                  <ProductText pr={pr} pp={pp} active={active === i} desktop={desktop} />
                </ScrubText>
              ))}
            </div>
          </div>
        </motion.div>

        {/* La pantalla que se convierte en cada producto */}
        <div className="absolute inset-x-0 top-[76px] bottom-0 flex justify-center pointer-events-none" style={{ perspective: 1600 }}>
          <motion.div
            className="relative nx-panel nx-app !rounded-[22px] overflow-hidden"
            style={{ width: frameW, height: frameH, x: fx, y: fy, scale: fs, rotateX: frx, rotateY: wob, transformOrigin: "50% 0%" }}
          >
            {products.map((pr, i) => {
              const Screen = APP_SCREENS[pr.key];
              return (
                <Wipe key={pr.key} p={p} range={i === 0 ? [-1, seg(0)[1]] : seg(i)} first={i === 0} last={i === N - 1}>
                  <Fit k={k}>
                    <div className="h-full overflow-hidden"><Screen lang={lang} /></div>
                  </Fit>
                </Wipe>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
