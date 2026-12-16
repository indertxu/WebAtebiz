import BrandLogo from "./BrandLogo";
import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Building2, Globe, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRODUCT_LINKS } from "@/lib/i18n-translations";
import { CountUp, EASE, Magnetic, Marquee, Reveal, Stagger, StaggerItem, useSpotlight } from "./fx";
import { SectionMark } from "./SectionMark";

/* ---------- 04 · Conectores ---------- */

const CHIP_LOGO = {
  "Business Central": "microsoft", PostgreSQL: "postgresql", Supabase: "supabase", "SAP Business One": "sap", HubSpot: "hubspot", Salesforce: "salesforce",
  "Google Cloud": "googlecloud", "Microsoft Fabric": "microsoft", BigQuery: "googlecloud", Snowflake: "snowflake", Outlook: "microsoft", Teams: "teams",
  Excel: "excel", "Power BI": "powerbi", MySQL: "mysql", Oracle: "oracle",
};

function Chip({ label }) {
  const logo = CHIP_LOGO[label];
  return (
    <span
      className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-[14px] px-4 py-3 text-[15px] font-semibold"
      style={{ background: "var(--nx-card)", border: "1px solid var(--nx-line)", color: "var(--nx-fg)", boxShadow: "var(--nx-shadow-card)" }}
    >
      {logo ? (
        <span className="w-7 h-7 rounded-[8px] grid place-items-center bg-white shrink-0" style={{ boxShadow: "0 0 0 1px rgba(15,42,30,.08)" }}>
          <BrandLogo name={logo} size={17} />
        </span>
      ) : (
        <span className="w-2 h-2 rounded-full" style={{ background: "var(--nx-accent)" }} />
      )}
      {label}
    </span>
  );
}

export function Connectors() {
  const { t } = useI18n();
  const c = t.home.connectors;
  return (
    <section id="conectores" className="relative nx-scene overflow-hidden">
      <SectionMark n={6} />
      <div className="nx-wrap">
        <Reveal className="grid lg:grid-cols-2 gap-6 items-end">
          <div>
            <div className="nx-eyebrow"><b>{c.tag}</b></div>
            <h2 className="nx-h2 mt-4 max-w-[16ch]">{c.title}</h2>
          </div>
          <p className="nx-lead">{c.desc}</p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-3">
        <Marquee items={c.row1} speed={42} renderItem={(x) => <Chip label={x} />} />
        <Marquee items={c.row2} speed={48} className="nx-marquee-rev" renderItem={(x) => <Chip label={x} />} />
      </div>
    </section>
  );
}

/* ---------- 05 · Velocidad (banda oscura) ---------- */

const SPEED = [
  { to: 4.2, d: 1, s: "s" },
  { to: 0.01, d: 2, s: "%" },
  { to: 3, d: 0, s: "x" },
  { text: "24/7" },
];

export function SpeedBand() {
  const { t, lang } = useI18n();
  const v = t.velocity;
  const sp = t.home.speed;
  const locale = lang === "en" ? "en-GB" : "es-ES";
  return (
    <section id="velocidad-home" className="relative nx-scene">
      <SectionMark n={7} />
      <div className="nx-wrap">
        <div className="nx-panel relative p-6 sm:p-10 lg:p-14">
          <div className="nx-glow-orb w-[480px] h-[480px] -right-32 -top-48" style={{ background: "rgba(52,211,153,.18)" }} aria-hidden="true" />
          <Reveal className="relative grid lg:grid-cols-[minmax(0,1fr)_auto] gap-6 items-end">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em]" style={{ color: "#6EE7B7" }}>{sp.tag} · Atebiz Reporting</div>
              <h2 className="font-semibold text-[clamp(32px,4.4vw,56px)] tracking-[-0.045em] leading-[1.02] mt-4 max-w-[18ch]" style={{ color: "var(--nx-panel-fg)" }}>
                {sp.title}
              </h2>
            </div>
            <Link
              to="/velocidad"
              className="nx-btn nx-focus self-start lg:self-end"
              style={{ border: "1px solid var(--nx-panel-block-line)", color: "var(--nx-panel-fg)", background: "rgba(255,255,255,.04)" }}
            >
              {sp.cta}
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <Stagger className="relative mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[18px] overflow-hidden" style={{ background: "var(--nx-panel-block-line)" }}>
            {v.metrics.map((m, i) => (
              <StaggerItem key={m.title} className="p-6 lg:p-7" style={{ background: "var(--nx-panel-solid, #0B2E24)" }}>
                <div className="font-mono font-medium tracking-[-0.04em] text-[clamp(44px,5vw,64px)] leading-none" style={{ color: "#6EE7B7" }}>
                  {SPEED[i].text ? SPEED[i].text : <CountUp to={SPEED[i].to} decimals={SPEED[i].d} suffix={SPEED[i].s} locale={locale} duration={2} />}
                </div>
                <h3 className="font-bold text-[17px] tracking-tight mt-5" style={{ color: "var(--nx-panel-fg)" }}>{m.title}</h3>
                <p className="text-[14px] mt-1.5 leading-relaxed" style={{ color: "var(--nx-panel-fg-2)" }}>{m.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 · Manifiesto (palabras que se encienden con el scroll) ---------- */

function ScrollWord({ word, range, progress, accent }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block mr-[0.24em] ${accent ? "nx-grad" : ""}`}>
      {word}
    </motion.span>
  );
}

const PILLAR_ICONS = [Zap, Layers, ShieldCheck];
const TRUST_ICONS = [Building2, Globe, Sparkles];

export function Manifesto() {
  const { t } = useI18n();
  const c = t.cta;
  const words = t.home.manifesto.words.split(" ");
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 25%"] });
  const spot = useSpotlight();

  return (
    <section id="manifiesto" className="relative nx-scene">
      <SectionMark n={8} />
      <div className="nx-wrap">
        <div className="nx-eyebrow"><b>{c.tag}</b></div>
        <h2 ref={ref} className="font-semibold tracking-[-0.055em] leading-[0.98] mt-5 text-[clamp(38px,min(7vw,11.5vh),100px)]" style={{ color: "var(--nx-fg)" }}>
          {words.map((w, i) => {
            const start = i / words.length;
            const accent = /inteligencia|intelligence/i.test(w);
            return reduce ? (
              <span key={i} className={`inline-block mr-[0.24em] ${accent ? "nx-grad" : ""}`}>{w}</span>
            ) : (
              <ScrollWord key={i} word={w} accent={accent} progress={scrollYProgress} range={[start, Math.min(1, start + 1.4 / words.length)]} />
            );
          })}
        </h2>
        <Reveal as="p" className="nx-lead mt-5 !max-w-[70ch]">
          {c.desc1} <b>{c.descHighlight}</b>
          {c.desc2}
        </Reveal>

        <Stagger className="mt-8 grid md:grid-cols-3 gap-4">
          {c.pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <StaggerItem key={p.title} className="nx-card nx-spot p-5 transition-transform hover:-translate-y-1" {...spot}>
                <div className="nx-icon"><Icon size={19} /></div>
                <h3 className="font-semibold text-[22px] tracking-[-0.03em] mt-5" style={{ color: "var(--nx-fg)" }}>{p.title}</h3>
                <p className="nx-body text-[15px] mt-1.5">{p.desc}</p>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {c.trust.map((label, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <span key={label} className="inline-flex items-center gap-2 text-[14.5px] font-semibold" style={{ color: "var(--nx-fg-2)" }}>
                <Icon size={16} style={{ color: "var(--nx-accent)" }} />
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 · Cierre con formulario ---------- */

const ORBIT = ["Business Central", "Konsolidator", "Excel", "Power BI", "Microsoft Fabric", "BigQuery", "PostgreSQL", "Outlook"];

export function FinalCall() {
  const { t, lang } = useI18n();
  const f = t.home.final;
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const reduce = useReducedMotion();
  const products = t.ecosystem.products;
  const en = lang === "en";

  const submit = (e) => {
    e.preventDefault();
    navigate(`/contacto${email ? `?email=${encodeURIComponent(email.trim())}` : ""}`);
  };

  return (
    <section id="hablemos" className="relative nx-scene overflow-hidden">
      <SectionMark n={10} />
      <div className="nx-aurora" aria-hidden="true" />
      <div className="nx-wrap relative z-10 text-center">
        {/* Órbita: el cubo en el centro y las fuentes de datos alrededor */}
        <div className="relative mx-auto w-full max-w-[640px] h-[200px] sm:h-[230px]" aria-hidden="true">
          {ORBIT.map((name, i) => {
            const angle = (i / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * 44;
            const y = 50 + Math.sin(angle) * 40;
            return (
              <motion.span
                key={name}
                className="absolute -translate-x-1/2 -translate-y-1/2 nx-glass rounded-full px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap hidden sm:inline-flex"
                style={{ left: `${x}%`, top: `${y}%`, color: "var(--nx-fg-2)" }}
                initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: EASE }}
                animate={reduce ? undefined : { y: [0, i % 2 ? -6 : 6, 0] }}
              >
                {name}
              </motion.span>
            );
          })}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] sm:w-[140px] rounded-[30px] p-5 nx-glass"
            style={{ boxShadow: "0 0 0 1px var(--nx-line), 0 30px 80px -20px var(--nx-aurora-1)" }}
            initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <img src="/logo.png" alt="" className="w-full h-auto" />
          </motion.div>
        </div>

        <h2 className="nx-h1 mt-4 mx-auto !text-[clamp(38px,5.4vw,72px)]">
          {en ? "Stop reconciling by hand." : "Deja de cuadrar a mano."}
        </h2>
        <p className="nx-lead mx-auto mt-5 !max-w-[620px]">{f.title}</p>

        <form onSubmit={submit} className="mt-8 mx-auto max-w-[580px] flex flex-wrap sm:flex-nowrap items-center gap-2 nx-glass rounded-full p-1.5">
          <label htmlFor="final-email" className="sr-only">Email</label>
          <input
            id="final-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.placeholder}
            className="flex-1 min-w-0 bg-transparent outline-none px-4 py-2.5 text-[15.5px]"
            style={{ color: "var(--nx-fg)" }}
          />
          <Magnetic>
            <button type="submit" className="nx-btn nx-btn-primary nx-focus !py-3 shrink-0">
              {f.button}
              <ArrowRight size={17} />
            </button>
          </Magnetic>
        </form>
        <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] mt-4 nx-muted">{f.note}</p>

        <div className="mt-8 flex flex-wrap justify-center items-center gap-2">
          <span className="text-[13px] mr-1 nx-muted">{f.products}</span>
          {products.map((p) => {
            const web = PRODUCT_LINKS[p.key]?.web;
            const cls = "nx-glass rounded-full px-3 py-1.5 text-[13px] font-medium inline-flex items-center gap-1 transition-colors hover:text-[var(--nx-fg)]";
            return web ? (
              <a key={p.key} href={web} target="_blank" rel="noopener noreferrer" className={cls} style={{ color: "var(--nx-fg-2)" }}>
                {p.name} <ArrowUpRight size={12} />
              </a>
            ) : (
              <Link key={p.key} to={`/productos#${p.key}`} className={cls} style={{ color: "var(--nx-fg-2)" }}>
                {p.name} <ArrowRight size={12} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
