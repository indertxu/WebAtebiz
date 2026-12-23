import React from "react";
import { useI18n } from "@/lib/i18n";
import { Eyebrow } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./fx";
import { FinalBand } from "./CTA";
import ProductTour from "./ProductTour";
import { Words } from "./kinetic";
import { ACCENT, MINIS } from "./Minis";

function ProductSection({ product, detail }) {
  const { t, lang } = useI18n();
  const Mini = MINIS[product.key];
  const acc = ACCENT[product.key];

  return (
    <section id={product.key} className="py-14 lg:py-20" style={{ borderTop: "1px solid var(--nx-line)" }}>
      <div className="nx-wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nx-pill">{product.category}</span>
              <span className={`nx-pill ${product.key === "next-management" ? "nx-pill-warn" : ""}`}>{product.status}</span>
            </div>
            <Words className="nx-h2 mt-4" parts={[["Atebiz"], [product.name.replace(/^Atebiz /, ""), true]]} />
            {detail.problem && (
              <p className="nx-body mt-4 text-[15.5px] max-w-[70ch] pl-4" style={{ borderLeft: "2px solid var(--nx-warn)" }}>
                {detail.problem}
              </p>
            )}
          </div>
          <div className="w-full lg:w-[380px]">
            <div className="h-[148px] rounded-[22px] overflow-hidden nx-family-mini" style={{ "--acc": acc.c, boxShadow: `0 0 0 6px ${acc.soft}` }} aria-hidden="true">
              <Mini en={lang === "en"} locale={lang === "en" ? "en-GB" : "es-ES"} />
            </div>
            <p className="text-[14px] nx-muted mt-4">
              {t.ecosystem.paraQuien}: <b style={{ color: "var(--nx-fg)" }}>{product.audience}</b>
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <Eyebrow tag={product.name}>{detail.blocksTitle}</Eyebrow>
          {detail.blocks && (
            <Stagger className="mt-5 grid md:grid-cols-3 gap-4">
              {detail.blocks.map((b) => (
                <StaggerItem key={b.title} className="nx-card p-6 transition-transform hover:-translate-y-1">
                  <h3 className="font-bold text-[18px] tracking-tight" style={{ color: "var(--nx-fg)" }}>{b.title}</h3>
                  <p className="nx-body text-[15px] mt-2">{b.desc}</p>
                </StaggerItem>
              ))}
            </Stagger>
          )}
          {detail.flow && (
            <Stagger
              as="ol"
              className={`mt-5 grid gap-4 ${
                detail.flow.length > 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {detail.flow.map((s, i) => (
                <StaggerItem as="li" key={s.title} className="nx-card p-5 grid gap-2 content-start transition-transform hover:-translate-y-1">
                  <span className="flex items-center gap-3" aria-hidden="true">
                    <span className="w-9 h-9 shrink-0 rounded-full grid place-items-center text-[14px] font-bold nx-step-on" style={{ background: acc.c, color: "#06140D", fontFamily: "var(--font-heading)", animationDelay: `${i * 0.9}s`, animationDuration: `${detail.flow.length * 0.9 + 0.8}s` }}>
                      {i + 1}
                    </span>
                    <span className="relative flex-1 h-[2px] rounded-full" style={{ background: "var(--nx-line-2)" }}>
                      {i < detail.flow.length - 1 && <i className="nx-step-dot" style={{ background: acc.c, animationDelay: `${i * 0.9}s`, animationDuration: `${detail.flow.length * 0.9 + 0.8}s` }} />}
                    </span>
                  </span>
                  <h3 className="font-bold text-[16.5px] tracking-tight mt-1" style={{ color: "var(--nx-fg)" }}>{s.title}</h3>
                  <p className="nx-body text-[14.5px]">{s.desc}</p>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>

        <div className="mt-6 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4">
          <div className="nx-soft p-6">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] nx-muted">{detail.listTitle}</h3>
            <ul className={`mt-4 grid gap-2.5 text-[15px] ${detail.list.length > 5 ? "sm:grid-cols-2 sm:gap-x-6" : ""}`}>
              {detail.list.map((l) => (
                <li key={l} className="nx-check">{l}</li>
              ))}
            </ul>
          </div>
          <div className="nx-soft p-6 grid gap-5 content-start">
            <div>
              <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] nx-muted">{detail.chipsTitle}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.chips.map((c) => (
                  <span key={c} className="nx-pill nx-pill-on">{c}</span>
                ))}
              </div>
            </div>
            {detail.chipsMore && (
              <div>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] nx-muted">{detail.chipsMoreLabel}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {detail.chipsMore.map((c) => (
                    <span key={c} className="nx-pill">{c}</span>
                  ))}
                </div>
              </div>
            )}
            <p className="nx-body text-[14.5px] pt-4" style={{ borderTop: "1px solid var(--nx-line)" }}>{detail.plans}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Products() {
  const { t } = useI18n();
  const pp = t.productsPage;
  const products = t.ecosystem.products;

  return (
    <>
      <ProductTour />

      {products.map((p) => (
        <ProductSection key={p.key} product={p} detail={pp.detail[p.key]} />
      ))}

      <section className="pb-16 lg:pb-24">
        <div className="nx-wrap">
          <FinalBand />
        </div>
      </section>
    </>
  );
}
