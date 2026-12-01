import React from "react";
import Journey from "@/components/atebiz/Journey";
import { Compare, Faq, Quiz } from "@/components/atebiz/HomeExtras";
import { Connectors, FinalCall, Manifesto, SpeedBand } from "@/components/atebiz/HomeSections";
import ProgressDock from "@/components/atebiz/ProgressDock";

const SECTION_IDS = ["inicio", "antes-despues", "empezar", "conectores", "velocidad-home", "manifiesto", "preguntas", "hablemos"];

export default function Home() {
  return (
    <>
      <Journey />
      <Compare />
      <Quiz />
      <Connectors />
      <SpeedBand />
      <Manifesto />
      <Faq />
      <FinalCall />
      <ProgressDock ids={SECTION_IDS} />
    </>
  );
}
