import React, { useId } from "react";

/*
  Marca Atebiz (presentación de marca, dic 2026):
  - Logo completo: ATEBIZ en Space Grotesk 700, cursiva a 12° con un corte ascendente.
  - Versión corta: "ab" con el punto lima, que es el dato.
  - Icono de app: la versión corta en negro sobre lima.
  Las letras van como trazados para que el logo sea idéntico aunque la fuente no haya cargado.
*/

const WM = "M55.02 70 66.42 26.6H80.68L92.09 70H83.66L81.3 60.45H65.8L63.45 70ZM67.73 52.89H79.38L74.11 31.75H73Z M105.48 70V34.04H92.84V26.6H126.32V34.04H113.67V70Z M130.04 70V26.6H157.94V34.04H138.22V44.39H156.2V51.83H138.22V62.56H158.31V70Z M161.28 70V62.81H166.99V33.79H161.28V26.6H183.6Q187.57 26.6 190.52 27.93Q193.46 29.27 195.1 31.71Q196.75 34.16 196.75 37.57V38.19Q196.75 41.17 195.63 43.06Q194.52 44.95 193 45.98Q191.48 47 190.11 47.43V48.55Q191.48 48.92 193.09 49.94Q194.7 50.97 195.85 52.89Q197 54.81 197 57.91V58.53Q197 62.13 195.32 64.7Q193.65 67.27 190.7 68.64Q187.76 70 183.85 70ZM175.17 62.56H182.86Q185.53 62.56 187.17 61.26Q188.81 59.96 188.81 57.54V56.92Q188.81 54.5 187.2 53.2Q185.59 51.9 182.86 51.9H175.17ZM175.17 44.46H182.74Q185.28 44.46 186.92 43.15Q188.56 41.85 188.56 39.56V38.94Q188.56 36.58 186.95 35.31Q185.34 34.04 182.74 34.04H175.17Z M201.83 70V26.6H210.02V70Z M215.1 70V59.58L236.55 34.91V33.92H215.72V26.6H245.11V37.02L223.66 61.69V62.68H245.23V70Z";
const AB = "M127.82 75.18Q123.37 75.18 119.84 73.62Q116.32 72.07 114.26 69.09Q112.2 66.1 112.2 61.82Q112.2 57.54 114.26 54.64Q116.32 51.74 119.97 50.27Q123.62 48.8 128.33 48.8H139.75V46.45Q139.75 43.51 137.9 41.62Q136.06 39.73 132.02 39.73Q128.08 39.73 126.14 41.53Q124.21 43.34 123.62 46.2L113.88 42.92Q114.89 39.73 117.11 37.08Q119.34 34.44 123.08 32.8Q126.82 31.16 132.19 31.16Q140.42 31.16 145.21 35.28Q150 39.39 150 47.2V62.74Q150 65.26 152.35 65.26H155.71V74H148.66Q145.55 74 143.53 72.49Q141.52 70.98 141.52 68.46V68.37H139.92Q139.58 69.38 138.41 71.02Q137.23 72.66 134.71 73.92Q132.19 75.18 127.82 75.18ZM129.67 66.61Q134.12 66.61 136.94 64.13Q139.75 61.65 139.75 57.54V56.7H129.08Q126.14 56.7 124.46 57.96Q122.78 59.22 122.78 61.48Q122.78 63.75 124.55 65.18Q126.31 66.61 129.67 66.61Z M178.39 75.18Q172.76 75.18 169.74 73.24Q166.72 71.31 165.29 68.96H163.78V74H153.36V15.2H163.94V37.12H165.46Q166.38 35.61 167.93 34.27Q169.49 32.92 172.05 32.04Q174.61 31.16 178.39 31.16Q183.43 31.16 187.72 33.64Q192 36.12 194.6 40.9Q197.21 45.69 197.21 52.5V53.84Q197.21 60.64 194.6 65.43Q192 70.22 187.72 72.7Q183.43 75.18 178.39 75.18ZM175.2 65.94Q180.07 65.94 183.35 62.79Q186.62 59.64 186.62 53.59V52.75Q186.62 46.7 183.39 43.55Q180.16 40.4 175.2 40.4Q170.33 40.4 167.05 43.55Q163.78 46.7 163.78 52.75V53.59Q163.78 59.64 167.05 62.79Q170.33 65.94 175.2 65.94Z";
const AB_APP = "M30.58 72.92Q27.08 72.92 24.31 71.7Q21.53 70.48 19.92 68.14Q18.3 65.8 18.3 62.43Q18.3 59.06 19.92 56.79Q21.53 54.51 24.41 53.36Q27.28 52.2 30.97 52.2H39.95V50.35Q39.95 48.04 38.5 46.56Q37.04 45.07 33.88 45.07Q30.77 45.07 29.26 46.49Q27.74 47.91 27.28 50.15L19.62 47.58Q20.41 45.07 22.16 42.99Q23.91 40.91 26.85 39.63Q29.78 38.34 34.01 38.34Q40.48 38.34 44.24 41.57Q48 44.81 48 50.95V63.16Q48 65.14 49.85 65.14H52.49V72H46.94Q44.5 72 42.92 70.81Q41.33 69.62 41.33 67.64V67.58H40.08Q39.82 68.37 38.89 69.66Q37.97 70.94 35.99 71.93Q34.01 72.92 30.58 72.92ZM32.03 66.19Q35.53 66.19 37.74 64.25Q39.95 62.3 39.95 59.06V58.4H31.57Q29.26 58.4 27.94 59.39Q26.62 60.38 26.62 62.17Q26.62 63.95 28 65.07Q29.39 66.19 32.03 66.19Z M70.31 72.92Q65.89 72.92 63.51 71.41Q61.13 69.89 60.01 68.04H58.82V72H50.64V25.8H58.96V43.03H60.14Q60.87 41.84 62.09 40.78Q63.31 39.73 65.33 39.03Q67.34 38.34 70.31 38.34Q74.27 38.34 77.63 40.29Q81 42.23 83.05 46Q85.09 49.76 85.09 55.1V56.16Q85.09 61.51 83.05 65.27Q81 69.03 77.63 70.98Q74.27 72.92 70.31 72.92ZM67.8 65.66Q71.63 65.66 74.2 63.19Q76.78 60.71 76.78 55.96V55.3Q76.78 50.55 74.24 48.07Q71.69 45.6 67.8 45.6Q63.97 45.6 61.4 48.07Q58.82 50.55 58.82 55.3V55.96Q58.82 60.71 61.4 63.19Q63.97 65.66 67.8 65.66Z";

/* Logo completo. Hereda el color del texto (currentColor). */
export function AtebizWordmark({ className = "", style, title = "Atebiz", animated = false }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="20 20 260 62" className={className} style={style} role="img" aria-label={title}>
      <defs>
        <mask id={`cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="100">
          <rect width="300" height="100" fill="#fff" />
          <path d="M0 60 L300 36" stroke="#000" strokeWidth="4" className={animated ? "nx-wm-cut" : undefined} />
        </mask>
      </defs>
      <g mask={`url(#cut-${id})`}>
        <path d={WM} fill="currentColor" transform="skewX(-12)" />
      </g>
      {animated && <path d="M0 60 L300 36" stroke="#D4F25F" strokeWidth="2.2" fill="none" className="nx-wm-flash" />}
    </svg>
  );
}

/* Versión corta "ab". bg: color del fondo sobre el que va (rodea el punto); accent: el punto. */
export function AtebizAb({ className = "", style, bg = "#000", accent = "#D4F25F", title = "Atebiz" }) {
  return (
    <svg viewBox="100 12 100 76" className={className} style={style} role="img" aria-label={title}>
      <path d={AB} fill="currentColor" />
      <circle cx="150" cy="56" r="7" fill={bg} />
      <circle cx="150" cy="56" r="5" fill={accent} />
    </svg>
  );
}

/* Icono de app: siempre sobre lima. */
export function AtebizAppIcon({ size = 32, className = "", style, title }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <rect width="100" height="100" rx="23" fill="#D4F25F" />
      <path d={AB_APP} fill="#000" />
      <circle cx="48.5" cy="57.5" r="6" fill="#D4F25F" />
      <circle cx="48.5" cy="57.5" r="4.2" fill="#0C875F" />
    </svg>
  );
}

export const BRAND_PATHS = { WM, AB, AB_APP };
