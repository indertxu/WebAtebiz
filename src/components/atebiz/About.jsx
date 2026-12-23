import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LineChart, Lock, Shield, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHead } from "./ui";
import { ProductCta } from "./Ecosystem";
import { Stagger, StaggerItem } from "./fx";
import AboutStage from "./AboutStage";
import Cube, { PRODUCT_TO_FACE } from "./Cube";

const VALUE_ICONS = [Zap, LineChart, Shield, Lock];

export default function About() {
  const { t } = useI18n();
  const a = t.about;
  const products = t.ecosystem.products;

  return (
    <>
      <AboutStage />

      <section className="py-14 lg:py-20">
        <Stagger className="nx-wrap grid lg:grid-cols-4 sm:grid-cols-2 gap-4">
          {a.values.map((v, i) => {
            const Icon = VALUE_ICONS[i];
            return (
              <StaggerItem key={v.title} className="nx-card p-6 transition-transform hover:-translate-y-1">
                <div className="nx-icon"><Icon size={19} /></div>
                <h2 className="font-semibold text-[24px] tracking-[-0.03em] mt-5" style={{ color: "var(--nx-fg)" }}>{v.title}</h2>
                <p className="nx-body text-[15px] mt-1.5">{v.desc}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <section className="py-14 lg:py-20">
        <div className="nx-wrap">
          <SectionHead
            tag={a.ofrecemosTag}
            title={
              <>
                {a.ofrecemosTitle1} <span className="nx-grad">{a.ofrecemosHighlight}</span>
                {a.ofrecemosTitle2}
              </>
            }
            desc={a.ofrecemosDesc}
          />
          <Stagger className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {products.map((p) => (
              <StaggerItem as="article" key={p.key} className="nx-card p-6 flex flex-col transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 shrink-0"><Cube active={PRODUCT_TO_FACE[p.key]} className="w-full h-full" label={p.name} /></span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-[18px] tracking-tight" style={{ color: "var(--nx-fg)" }}>{p.name}</h3>
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] nx-muted">{p.status}</span>
                  </div>
                </div>
                <p className="nx-body text-[15px] mt-4 flex-1">{p.desc}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <ProductCta product={p} />
                  <Link to={`/productos#${p.key}`} className="nx-link nx-focus text-[14px]">{a.verFicha} →</Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/productos" className="nx-btn nx-btn-primary nx-focus">
              {a.verTodos}
              <ArrowRight size={17} />
            </Link>
            <Link to="/contacto" className="nx-btn nx-btn-ghost nx-focus">
              {a.hablarEquipo}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
