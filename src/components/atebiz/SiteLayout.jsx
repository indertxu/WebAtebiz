import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout() {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* Al cambiar de página, la nueva se asienta desde abajo y la anterior no deja salto */}
      <motion.main
        key={pathname}
        className="flex-1"
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1, transitionEnd: { transform: "none" } }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50% 0%" }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}
