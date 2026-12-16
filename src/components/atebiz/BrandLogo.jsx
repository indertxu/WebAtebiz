import React from "react";
import { BRAND_LOGOS } from "@/lib/brand-logos";

/* Logo de una integración (Business Central, Supabase, HubSpot…) */
export default function BrandLogo({ name, size = 18, className = "" }) {
  const l = BRAND_LOGOS[name];
  if (!l) return null;
  return (
    <svg
      viewBox={`0 0 ${l.w} ${l.h}`}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: l.body }}
    />
  );
}
