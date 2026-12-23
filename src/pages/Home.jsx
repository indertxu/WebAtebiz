import React from "react";
import Journey from "@/components/atebiz/Journey";
import { Compare } from "@/components/atebiz/CompareScene";
import { Quiz } from "@/components/atebiz/QuizLive";
import { Connectors } from "@/components/atebiz/ConnectScene";
import { SpeedBand } from "@/components/atebiz/SpeedScene";
import { Manifesto } from "@/components/atebiz/ManifestoScene";
import { Faq } from "@/components/atebiz/FaqScene";
import { FinalCall } from "@/components/atebiz/FinalScene";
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
