import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ProductCta } from "./Ecosystem";
import { Stagger, StaggerItem } from "./fx";
import AboutStage from "./AboutStage";
import { Words } from "./kinetic";
import { ACCENT, MINIS } from "./Minis";
import { ValueArt } from "./ValueArt";

export default function About() {
  const { t, lang } = useI18n();
  const en = lang === "en";
  const a = t.about;
  const products = t.ecosystem.products;

  return (
    <>
      <AboutStage />

      <section className="py-14 lg:py-24">
        <Stagger className="nx-wrap grid lg:grid-cols-4 sm:grid-cols-2 gap-x-6 gap-y-10">
          {a.values.map((v, i) => (
            <StaggerItem key={v.title}>
              <ValueArt i={i} />
              <h2 className="nx-h3 mt-5">{v.title}</h2>
              <p className="nx-body text-[15px] mt-1.5">{v.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-14 lg:py-20">
        <div className="nx-wrap">
          <div className="nx-eyebrow"><b>{a.ofrecemosTag}</b></div>
          <Words className="nx-h2 mt-4 max-w-[20ch]" parts={[[a.ofrecemosTitle1], [a.ofrecemosHighlight, true], [a.ofrecemosTitle2]]} />
          <p className="nx-lead mt-5">{a.ofrecemosDesc}</p>
          <Stagger className="mt-10 grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {products.map((p, i) => {
              const Mini = MINIS[p.key];
              return (
                <StaggerItem as="article" key={p.key} className={`nx-family-card rounded-[22px] flex flex-col ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""}`} style={{ "--acc": ACCENT[p.key].c }}>
                  <div className="h-[132px] m-2 mb-0 rounded-[16px] overflow-hidden nx-family-mini" aria-hidden="true"><Mini en={en} locale={en ? "en-GB" : "es-ES"} /></div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="nx-h3 !text-[23px]">{p.name}</h3>
                    <p className="nx-body text-[15px] mt-2 flex-1">{p.desc}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <ProductCta product={p} />
                      <Link to={`/productos#${p.key}`} className="nx-link nx-focus text-[14px]">{a.verFicha}</Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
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
