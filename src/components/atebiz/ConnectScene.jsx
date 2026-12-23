import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { AtebizAppIcon } from "./Brand";
import BrandLogo from "./BrandLogo";
import { EASE, Marquee, Reveal } from "./fx";
import { Words, useLive } from "./kinetic";
import { useMedia } from "./morph";

/* Los sistemas entran por cables, pasan por Atebiz y salen hacia la nube y el BI */

const IN = [["Business Central", "microsoft"], ["SAP Business One", "sap"], ["Oracle", "oracle"], ["HubSpot", "hubspot"], ["Salesforce", "salesforce"], ["PostgreSQL", "postgresql"], ["Supabase", "supabase"], ["MySQL", "mysql"]];
const OUT = [["Power BI", "powerbi"], ["Excel", "excel"], ["Teams", "teams"], ["Outlook", "microsoft"], ["Microsoft Fabric", "microsoft"], ["Google Cloud", "googlecloud"], ["BigQuery", "googlecloud"], ["Snowflake", "snowflake"]];

function layout(desktop) {
  if (desktop) {
    const W = 1200, H = 460, cx = 600, cy = 230;
    // dos columnas por lado, al tresbolillo
    const side = (s) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const outer = i % 2 === 0;
      const y = 52 + i * 51;
      const x = outer ? 62 : 238 - Math.abs(i - 3.5) * 8;
      return { x: s < 0 ? x : W - x, y };
    });
    const wire = ({ x, y }) => `M${x} ${y} C${x + (cx - x) * 0.55} ${y} ${cx - (cx - x) * 0.42} ${cy} ${cx} ${cy}`;
    return { W, H, cx, cy, a: side(-1), b: side(1), wire };
  }
  const W = 360, H = 560, cx = 180, cy = 280;
  const grid = (top) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const far = i < 4;
    return { x: 45 + (i % 4) * 90, y: top ? (far ? 36 : 126) : (far ? H - 48 : H - 138) };
  });
  const wire = ({ x, y }) => `M${x} ${y} C${x} ${(y + cy) / 2} ${cx} ${(y + cy) / 2} ${cx} ${cy}`;
  return { W, H, cx, cy, a: grid(true), b: grid(false), wire };
}

function Tile({ name, logo, pos, L, i, hot, setHot, reduce }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10" style={{ left: `${(pos.x / L.W) * 100}%`, top: `${(pos.y / L.H) * 100}%` }}>
      <motion.div
        className="flex flex-col lg:flex-row items-center gap-1 lg:gap-2.5"
        initial={reduce ? false : { opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 + i * 0.05 }}
        onMouseEnter={() => setHot(name)}
        onMouseLeave={() => setHot(null)}
      >
        <motion.span className="w-11 h-11 lg:w-[46px] lg:h-[46px] rounded-[13px] grid place-items-center bg-white" animate={{ scale: hot === name ? 1.18 : 1, boxShadow: hot === name ? "0 0 0 4px #D4F25F" : "0 0 0 0px #D4F25F" }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
          <BrandLogo name={logo} size={24} />
        </motion.span>
        <span className="text-[10.5px] leading-[1.15] w-[82px] text-center lg:w-auto lg:absolute lg:top-full lg:mt-1 lg:left-1/2 lg:-translate-x-1/2 lg:text-[12px] font-medium lg:whitespace-nowrap" style={{ color: hot === name ? "#D4F25F" : "#BFD3C8" }}>{name}</span>
      </motion.div>
    </div>
  );
}

function Wires({ L, live, reduce, hot }) {
  const all = [...L.a.map((p, i) => [p, IN[i][0], true, i]), ...L.b.map((p, i) => [p, OUT[i][0], false, i])];
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }} aria-hidden="true">
      {all.map(([pos, name, inn, i]) => {
        const d = L.wire(pos);
        const on = hot === name;
        return (
          <g key={name}>
            <motion.path
              d={d} fill="none" stroke={on ? "#D4F25F" : "#3F7A63"} strokeWidth={on ? 2.6 : 1.4}
              initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.3 + i * 0.06 }}
            />
            {live && !reduce && (
              <circle r={on ? 5 : 3.4} fill={inn ? "#D4F25F" : "#2EE0A8"} opacity="0">
                <animateMotion dur={`${2.6 + (i % 4) * 0.5}s`} begin={`${(inn ? 0 : 1.3) + i * 0.43}s`} repeatCount="indefinite" path={d} keyPoints={inn ? "0;1" : "1;0"} keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" dur={`${2.6 + (i % 4) * 0.5}s`} begin={`${(inn ? 0 : 1.3) + i * 0.43}s`} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Connectors() {
  const { t } = useI18n();
  const c = t.home.connectors;
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");
  const [ref, live] = useLive("100px");
  const [hot, setHot] = useState(null);
  const L = layout(desktop);
  const shown = new Set([...IN, ...OUT].map(([n]) => n));
  const rest = [...c.row1, ...c.row2].filter((x) => !shown.has(x));
  return (
    <section id="conectores" ref={ref} className="nx-field nx-field-bosque relative nx-scene">
      <div className="nx-wrap w-full">
        <div className="text-center">
          <div className="nx-eyebrow justify-center"><b>{c.tag}</b></div>
          <Words className="nx-h2 mt-3 mx-auto" parts={[[c.title]]} />
          <Reveal as="p" className="nx-lead mt-4 mx-auto !max-w-[56ch]" y={20}>{c.desc}</Reveal>
        </div>
        <div className="relative mx-auto mt-8 lg:mt-6 w-full max-w-[390px] lg:max-w-[1200px]" style={{ aspectRatio: `${L.W} / ${L.H}` }}>
          <Wires L={L} live={live} reduce={reduce} hot={hot} />
          {L.a.map((p, i) => <Tile key={IN[i][0]} name={IN[i][0]} logo={IN[i][1]} pos={p} L={L} i={i} hot={hot} setHot={setHot} reduce={reduce} />)}
          {L.b.map((p, i) => <Tile key={OUT[i][0]} name={OUT[i][0]} logo={OUT[i][1]} pos={p} L={L} i={i + 4} hot={hot} setHot={setHot} reduce={reduce} />)}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <span className="nx-hub-ring" aria-hidden="true" /><span className="nx-hub-ring" style={{ animationDelay: "1.3s" }} aria-hidden="true" />
            <motion.div className="relative w-[92px] lg:w-[128px]" initial={reduce ? false : { scale: 0, rotate: -12 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, damping: 15 }}>
              <AtebizAppIcon size="100%" />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="mt-8 lg:mt-10">
        <Marquee items={[...rest, ...rest]} speed={44} renderItem={(x) => <span className="inline-flex items-center gap-6 pr-3 text-[17px] font-semibold" style={{ fontFamily: "var(--font-heading)", color: "#BFD3C8" }}>{x}<i className="w-1.5 h-1.5 rounded-full" style={{ background: "#D4F25F" }} /></span>} />
      </div>
    </section>
  );
}
