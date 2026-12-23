import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/*
  Gestión del scroll al navegar:
  - Enlace nuevo (PUSH): arriba del todo, o a la sección si el enlace lleva #ancla.
  - Botón atrás/adelante del navegador (POP): vuelve exactamente al punto donde estabas
    en esa página. Las posiciones se guardan por entrada del historial (location.key)
    en sessionStorage, así que también sobreviven a una recarga.
*/

const STORAGE_KEY = "atebiz_scroll_positions";
const MAX_WAIT_MS = 2500;

const loadPositions = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

const savePositions = (positions) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    /* sin almacenamiento: las posiciones duran mientras la pestaña siga abierta */
  }
};

const getHashId = (hash) => {
  const rawId = hash.slice(1);
  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
};

const jump = (top) => window.scrollTo({ top, left: 0, behavior: "instant" });

export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(null);
  const currentKey = useRef(location.key);

  if (positions.current === null) positions.current = loadPositions();

  // El navegador no debe restaurar por su cuenta: lo hace antes de que React pinte
  // la página anterior y acaba arriba del todo.
  useEffect(() => {
    if (!("scrollRestoration" in window.history)) return undefined;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  // Apunta la posición de la entrada actual en cada scroll
  useEffect(() => {
    let saveTimer;
    const record = () => {
      positions.current[currentKey.current] = window.scrollY;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => savePositions(positions.current), 150);
    };
    const flush = () => {
      positions.current[currentKey.current] = window.scrollY;
      savePositions(positions.current);
    };
    window.addEventListener("scroll", record, { passive: true });
    window.addEventListener("pagehide", flush);
    return () => {
      clearTimeout(saveTimer);
      window.removeEventListener("scroll", record);
      window.removeEventListener("pagehide", flush);
    };
  }, []);

  // Al cambiar de entrada del historial
  useLayoutEffect(() => {
    // A partir de aquí, el scroll se apunta a la entrada nueva
    currentKey.current = location.key;

    // REPLACE, o un cambio dentro de la misma página que pide no mover el scroll
    // (abrir una categoría o un documento en Legal)
    if (navigationType === "REPLACE") return undefined;
    if (navigationType === "PUSH" && location.state?.keepScroll) return undefined;

    let frame;
    let cancelled = false;
    const start = performance.now();
    const stop = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
    // Si la persona empieza a hacer scroll mientras esperamos, la dejamos en paz
    const userScroll = () => stop();
    window.addEventListener("wheel", userScroll, { passive: true });
    window.addEventListener("touchstart", userScroll, { passive: true });
    window.addEventListener("keydown", userScroll);

    const restoreTo = (target) => {
      const attempt = () => {
        if (cancelled) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max >= target - 2 || performance.now() - start > MAX_WAIT_MS) {
          jump(target);
          return;
        }
        // La página aún se está montando: espera a que tenga altura suficiente
        frame = requestAnimationFrame(attempt);
      };
      attempt();
    };

    const scrollToHash = () => {
      const id = getHashId(location.hash);
      const attempt = () => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: navigationType === "POP" ? "instant" : "smooth", block: "start" });
          // La página aún se está asentando (transición, fuentes, escenas fijas):
          // si el destino se ha movido, se corrige al terminar.
          [700, 1400].forEach((ms) =>
            setTimeout(() => {
              if (cancelled) return;
              const target = el.getBoundingClientRect().top + window.scrollY - 80;
              if (Math.abs(window.scrollY - target) > 40) jump(target);
            }, ms)
          );
          return;
        }
        if (performance.now() - start < MAX_WAIT_MS) frame = requestAnimationFrame(attempt);
      };
      attempt();
    };

    if (navigationType === "POP") {
      const saved = positions.current[location.key];
      if (typeof saved === "number") restoreTo(saved);
      else if (location.hash) scrollToHash();
      else jump(0);
    } else if (location.hash) {
      scrollToHash();
    } else {
      jump(0);
    }

    return () => {
      stop();
      window.removeEventListener("wheel", userScroll);
      window.removeEventListener("touchstart", userScroll);
      window.removeEventListener("keydown", userScroll);
    };
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
