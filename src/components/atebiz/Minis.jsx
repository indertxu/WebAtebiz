import React from "react";
import { Check } from "lucide-react";
import { LiveNumber } from "./fx";
import BrandLogo from "./BrandLogo";

/* ---------- Tarjetas de la familia: cada una con su color y una mini vista viva ---------- */

export const ACCENT = {
  "next-data": { c: "#9BDB5E", soft: "rgba(155,219,94,.14)", n: "01" },
  "next-reporting": { c: "#34D399", soft: "rgba(52,211,153,.14)", n: "02" },
  "atebiz-planning": { c: "#B794F6", soft: "rgba(183,148,246,.14)", n: "03" },
  "next-management": { c: "#F2B53A", soft: "rgba(242,181,58,.14)", n: "04" },
  "atebiz-ifrs": { c: "#8FA8FF", soft: "rgba(143,168,255,.14)", n: "05" },
};

function MiniData() {
  const logos = ["microsoft", "supabase", "hubspot"];
  return (
    <div className="h-full grid grid-cols-[auto_1fr_auto] items-center gap-2 px-4">
      <div className="grid gap-1.5">
        {logos.map((l) => (
          <span key={l} className="w-7 h-7 rounded-[8px] grid place-items-center bg-white" style={{ boxShadow: "0 0 0 1px rgba(15,42,30,.07)" }}>
            <BrandLogo name={l} size={15} />
          </span>
        ))}
      </div>
      <svg viewBox="0 0 100 90" preserveAspectRatio="none" className="w-full h-[90px]" style={{ overflow: "visible" }} aria-hidden="true">
        {[14, 45, 76].map((y, i) => {
          const d = `M0 ${y} C50 ${y} 50 45 100 45`;
          return (
            <g key={y}>
              <path d={d} fill="none" stroke="#9BDB5E" strokeOpacity=".35" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              <circle r="2.6" fill="#2F9E4F">
                <animateMotion dur={`${1.4 + i * 0.25}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="grid gap-1 w-[74px]">
        {[["Gold", "#C99A22", 88], ["Silver", "#7E8C99", 70], ["Bronze", "#C9773F", 100]].map(([l, c, w]) => (
          <div key={l}>
            <div className="text-[8.5px] font-semibold" style={{ color: c }}>{l}</div>
            <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
              <i className="block h-full rounded-full relative overflow-hidden" style={{ width: `${w}%`, background: c }}>
                <span className="absolute inset-0 nx-shimmer" />
              </i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniReporting({ locale }) {
  const d = "M0 62 C14 58 22 50 34 52 C48 54 56 38 70 36 C84 34 90 22 100 14";
  return (
    <div className="h-full flex flex-col justify-between px-4 py-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[8.5px] font-mono uppercase tracking-[0.08em]" style={{ color: "#7D9186" }}>EBITDA · YTD</div>
          <div className="text-[19px] font-medium tracking-[-0.03em]" style={{ color: "#0F2A1E" }}>
            <LiveNumber start={11.2} step={[0.001, 0.004]} every={600} decimals={2} suffix=" M €" locale={locale} />
          </div>
        </div>
        <span className="rounded-full px-2 py-1 text-[9.5px] font-semibold" style={{ background: "#E6F6DF", color: "#1E7A3A" }}>↗ +13 %</span>
      </div>
      <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="w-full h-[54px]" style={{ overflow: "visible" }} aria-hidden="true">
        <path d={`${d} L100 70 L0 70 Z`} fill="#34D399" opacity=".16" />
        <path d={d} fill="none" stroke="#1E9E6A" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx="100" cy="14" r="3" fill="#1E9E6A">
          <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function MiniPlanning({ en }) {
  const budget = "M0 58 L100 22";
  const actual = "M0 60 C12 56 20 50 30 49 C40 48 48 40 58 37";
  const fc = "M58 37 C70 33 82 26 100 18";
  return (
    <div className="h-full flex flex-col justify-between px-4 py-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[8.5px] font-mono uppercase tracking-[0.08em] whitespace-nowrap" style={{ color: "#7D9186" }}>{en ? "Forecast vs budget" : "Forecast vs ppto."}</div>
          <div className="text-[19px] font-medium tracking-[-0.03em] whitespace-nowrap" style={{ color: "#0F2A1E" }}>{en ? "+4.2 %" : "+4,2 %"}</div>
        </div>
        <span className="rounded-full px-2 py-1 text-[9.5px] font-semibold whitespace-nowrap" style={{ background: "#EFE9FC", color: "#6B4FC4" }}>{en ? "Base · 2027" : "Base · 2027"}</span>
      </div>
      <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="w-full h-[54px]" style={{ overflow: "visible" }} aria-hidden="true">
        <path d={budget} fill="none" stroke="#9AA9A0" strokeWidth="1.4" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        <path d={actual} fill="none" stroke="#7C5CD6" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        <path d={fc} fill="none" stroke="#B794F6" strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke">
          <animate attributeName="stroke-dashoffset" values="14;0" dur="1.2s" repeatCount="indefinite" />
        </path>
        <circle cx="58" cy="37" r="3" fill="#7C5CD6">
          <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function MiniManagement({ en }) {
  const cols = en ? ["Lead", "Proposal", "Won"] : ["Lead", "Propuesta", "Ganado"];
  return (
    <div className="h-full grid grid-cols-3 gap-2 px-3 py-3">
      {cols.map((c, i) => (
        <div key={c} className="rounded-[10px] p-1.5 grid content-start gap-1.5" style={{ background: "rgba(255,255,255,.7)" }}>
          <div className="text-[8.5px] font-semibold uppercase tracking-[0.06em]" style={{ color: "#7D9186" }}>{c}</div>
          {[0, 1].slice(0, i === 2 ? 1 : 2).map((k) => (
            <div key={k} className="rounded-[7px] bg-white p-1.5" style={{ boxShadow: "0 1px 3px rgba(15,42,30,.08)" }}>
              <i className="block h-1.5 w-4/5 rounded-full" style={{ background: "#E4EDE6" }} />
              <i className="block h-1.5 w-1/2 rounded-full mt-1" style={{ background: i === 2 ? "#F2B53A" : "#E4EDE6" }} />
            </div>
          ))}
          {i === 1 && (
            <div className="rounded-[7px] bg-white p-1.5 nx-mgmt-move" style={{ boxShadow: "0 6px 14px -6px rgba(242,181,58,.7)", outline: "1.5px solid #F2B53A" }}>
              <i className="block h-1.5 w-3/4 rounded-full" style={{ background: "#F7D58A" }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniIfrs() {
  const items = [["IFRS 15", 78], ["IFRS 16", 64], ["IFRS 18", 52]];
  return (
    <div className="h-full flex flex-col justify-center gap-2 px-4">
      {items.map(([l, w], i) => (
        <div key={l} className="flex items-center gap-2">
          <span className="w-[54px] text-[10px] font-mono font-semibold" style={{ color: "#3B55B8" }}>{l}</span>
          <div className="flex-1 h-[7px] rounded-full overflow-hidden" style={{ background: "rgba(15,42,30,.07)" }}>
            <i className="block h-full rounded-full relative overflow-hidden" style={{ width: `${w}%`, background: "linear-gradient(90deg,#4D6FE0,#8FA8FF)" }}>
              <span className="absolute inset-0 nx-shimmer" style={{ animationDelay: `${i * 0.4}s` }} />
            </i>
          </div>
          <span className="w-4 h-4 rounded-full grid place-items-center nx-ping" style={{ background: "#E6F6DF", color: "#2F9E4F" }}><Check size={10} /></span>
        </div>
      ))}
    </div>
  );
}

export const MINIS = {
  "next-data": MiniData,
  "next-reporting": MiniReporting,
  "atebiz-planning": MiniPlanning,
  "next-management": MiniManagement,
  "atebiz-ifrs": MiniIfrs,
};
