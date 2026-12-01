import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/*
  Fondo vivo del hero: una rejilla fina por la que viajan "paquetes" de datos
  (como apuntes que van del ERP al informe). Los puntos se encienden al cruzar
  nodos y el cursor ilumina la zona por la que pasa.
  Lee los colores del tema (--nx-accent, --nx-fg) para funcionar en claro y oscuro.
*/

const CELL = 56;

export default function DataField({ className = "" }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };
    let packets = [];
    let pulses = [];

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        accent: cs.getPropertyValue("--nx-accent").trim() || "#3EE0A4",
        fg: cs.getPropertyValue("--nx-fg").trim() || "#F4F6F5",
        dark: document.documentElement.classList.contains("dark"),
      };
    };
    let colors = readColors();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 26000);
      packets = Array.from({ length: Math.max(14, Math.min(70, count)) }, () => spawn(true));
    };

    const spawn = (anywhere = false) => {
      const horizontal = Math.random() < 0.6;
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      const lane = horizontal ? Math.floor(Math.random() * rows) * CELL : Math.floor(Math.random() * cols) * CELL;
      const len = horizontal ? w : h;
      return {
        horizontal,
        lane,
        pos: anywhere ? Math.random() * len : -40,
        speed: 0.35 + Math.random() * 1.1,
        tail: 40 + Math.random() * 120,
        alpha: 0.35 + Math.random() * 0.55,
      };
    };

    const hexToRgb = (hex) => {
      const m = hex.replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);
      return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [62, 224, 164];
    };

    const draw = () => {
      const [ar, ag, ab] = hexToRgb(colors.accent);
      ctx.clearRect(0, 0, w, h);

      // Rejilla con brillo alrededor del cursor
      ctx.lineWidth = 1;
      const gridAlpha = colors.dark ? 0.045 : 0.06;
      ctx.strokeStyle = colors.dark ? `rgba(255,255,255,${gridAlpha})` : `rgba(6,42,33,${gridAlpha})`;
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      if (mouse.x > -999) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        g.addColorStop(0, `rgba(${ar},${ag},${ab},${colors.dark ? 0.16 : 0.12})`);
        g.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520);
      }

      // Paquetes de datos
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.pos += p.speed;
        const len = p.horizontal ? w : h;
        if (p.pos - p.tail > len) {
          packets[i] = spawn();
          continue;
        }
        const x1 = p.horizontal ? p.pos : p.lane;
        const y1 = p.horizontal ? p.lane : p.pos;
        const x0 = p.horizontal ? p.pos - p.tail : p.lane;
        const y0 = p.horizontal ? p.lane : p.pos - p.tail;
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, `rgba(${ar},${ag},${ab},0)`);
        grad.addColorStop(1, `rgba(${ar},${ag},${ab},${p.alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x0 + 0.5, y0 + 0.5);
        ctx.lineTo(x1 + 0.5, y1 + 0.5);
        ctx.stroke();

        ctx.fillStyle = `rgba(${ar},${ag},${ab},${Math.min(1, p.alpha + 0.3)})`;
        ctx.beginPath();
        ctx.arc(x1 + 0.5, y1 + 0.5, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Al cruzar un nodo de la rejilla, deja un pulso
        const along = p.pos % CELL;
        if (along < p.speed && Math.random() < 0.18) pulses.push({ x: x1, y: y1, r: 2, a: 0.5 });
      }

      // Pulsos en los nodos
      pulses = pulses.filter((q) => q.a > 0.02);
      for (const q of pulses) {
        q.r += 0.6;
        q.a *= 0.94;
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${q.a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(q.x + 0.5, q.y + 0.5, q.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) {
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      if (reduce) draw();
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    // Cambio de tema: vuelve a leer los colores
    const mo = new MutationObserver(() => {
      colors = readColors();
      if (reduce) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} aria-hidden="true" />;
}
