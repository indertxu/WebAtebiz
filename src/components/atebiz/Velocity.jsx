import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRODUCT_LINKS } from "@/lib/i18n-translations";
import HelpArt from "./HelpArt";
import { Words } from "./kinetic";
import { Reveal, Stagger, StaggerItem } from "./fx";
import VelocityStage from "./VelocityStage";

export default function Velocity() {
  const { t } = useI18n();
  const v = t.velocity;

  return (
    <>
      <VelocityStage />

      <section className="py-14 lg:py-20">
        <div className="nx-wrap">
          <div className="nx-eyebrow"><b>{v.ayudaTag}</b></div>
          <Words className="nx-h2 mt-4 max-w-[20ch]" parts={[[v.ayudaTitle1], [v.ayudaHighlight, true], [v.ayudaTitle2]]} />
          <p className="nx-lead mt-5">{v.ayudaDesc}</p>
          <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
            {v.helps.map((h, i) => (
              <StaggerItem key={h.title} className="group">
                <div className="rounded-[22px] px-4 py-6 transition-transform duration-500 group-hover:-translate-y-1" style={{ background: "var(--nx-card)" }}><HelpArt i={i} /></div>
                <h3 className="font-semibold text-[20px] tracking-[-0.025em] mt-4" style={{ color: "var(--nx-fg)" }}>{h.title}</h3>
                <p className="nx-body text-[15px] mt-1.5">{h.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="nx-wrap">
          <Reveal className="nx-panel p-7 sm:p-12 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
            <div className="min-w-0">
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] nx-live" style={{ color: "#6EE7B7" }}>{v.ctaTag}</div>
              <h2 className="font-semibold tracking-[-0.045em] leading-[1.04] mt-4 text-[clamp(28px,3.8vw,44px)] max-w-[22ch]" style={{ color: "var(--nx-panel-fg)" }}>
                {v.ctaTitle}
              </h2>
              <p className="mt-4 text-[16px] max-w-[60ch]" style={{ color: "var(--nx-panel-fg-2)" }}>{v.ctaDesc}</p>
            </div>
            <a href={PRODUCT_LINKS["next-reporting"].web} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn-primary nx-focus">
              {v.explorar}
              <ArrowUpRight size={17} />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
