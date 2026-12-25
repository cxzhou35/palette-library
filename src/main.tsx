import "./style.css";
import { createRoot } from "react-dom/client";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { App } from "./App";
import { normalize } from "./lib/palettes";

const initial = JSON.parse(document.getElementById("data")!.textContent!).map(
  normalize,
);
createRoot(document.getElementById("root")!).render(
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <App initial={initial} />
    </MotionConfig>
  </LazyMotion>,
);
