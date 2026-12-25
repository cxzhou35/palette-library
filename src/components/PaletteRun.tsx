import { useLayoutEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { type Palette } from "../lib/palettes";
import { Kitten } from "./Kitten";
import "./palette-run.css";

import { Satchel } from "./Satchel";
import {
  arc,
  clamp,
  cycle,
  journey,
  stonePose,
  type Journey,
} from "../lib/kittenMotion";
const fade = 0.2;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";

function Spark({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      transform={translate(x, y) + " scale(" + size + ")"}
      fill="#F4A640"
      d="M0 -1 Q.1 -.1 .85 0 Q.1 .1 0 1 Q-.1 .1 -.85 0 Q-.1 -.1 0 -1"
    />
  );
}

function Stone({
  scene,
  index,
  color,
}: {
  scene: Journey;
  index: number;
  color: string;
}) {
  const pose = stonePose(scene, index);
  if (!pose) return null;
  const { x, y, angle, scale, glint, unfold, shadow } = pose;
  const height = 13 + 26 * unfold;
  return (
    <>
      <ellipse
        cx={x}
        cy="60"
        rx="11"
        ry="1.7"
        fill="#233D5A"
        opacity={0.12 * shadow}
      />
      <g transform={`${translate(x, y)} rotate(${angle}) scale(${scale})`}>
        <rect
          x="-8"
          y={6.5 - height}
          height={height}
          width="16"
          rx={6 - 2 * unfold}
          fill={color}
          stroke="#1C344F"
          strokeOpacity=".21"
          strokeWidth="1.2"
        />
        <path
          d="M-4 -2 Q-3 -4 1 -4"
          stroke="white"
          strokeWidth="1.9"
          opacity={0.78 * (1 - unfold)}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-5 4 Q1 6 6 2"
          stroke="#16314E"
          opacity={0.18 * (1 - unfold)}
          strokeWidth="2"
          fill="none"
        />
      </g>
      <Spark x={x + 10} y={y - 9} size={5 * glint} />
    </>
  );
}

function Scene({
  width,
  time,
  colors,
}: {
  width: number;
  time: number;
  colors: string[];
}) {
  const scene = journey(width, time);
  const { catX, bounce, pivot, finish } = scene;
  const stones = colors.map((color, i) => (
    <Stone key={i} scene={scene} index={i} color={color} />
  ));
  const start = 48,
    end = width - 87;
  const stepCount = Math.ceil((end - start) / 39);
  return (
    <svg
      viewBox={"0 0 " + width + " 72"}
      aria-hidden="true"
      opacity={clamp(Math.min(time, cycle - time) / fade)}
    >
      {Array.from({ length: stepCount }, (_, i) => {
        const x = start + ((i + 0.5) * (end - start)) / stepCount;
        const age = catX - x;
        return (
          <g
            key={i}
            transform={translate(x, 57 + (i % 2 ? 2 : -2)) + " rotate(74)"}
            fill="#95ABC1"
            opacity={0.55 * clamp((age - 10) / 18) * clamp((165 - age) / 95)}
          >
            <ellipse rx="3.2" ry="2.4" />
            <circle cx="-3.5" cy="-3.2" r="1.2" />
            <circle cy="-4.7" r="1.3" />
            <circle cx="3.5" cy="-3.2" r="1.2" />
          </g>
        );
      })}
      <ellipse
        cx={catX - 1}
        cy="61"
        rx={24 - 4 * bounce}
        ry="2.6"
        fill="#233D5A"
        opacity=".12"
      />
      <g transform={translate(catX, 60)}>
        <Kitten scene={scene} />
      </g>
      <Satchel scene={scene} colors={colors} />
      {stones}
      {scene.action.index >= 0 && scene.action.reach === 1 && (
        <path
          d="M-3 -2H2V-1H4V2H2V3H-3V2H-4V-1H-3Z"
          fill="#FFF6E9"
          stroke="#886E63"
          strokeWidth="1.1"
          shapeRendering="crispEdges"
          transform={translate(catX + scene.pawX, scene.pawY)}
        />
      )}
      <Satchel scene={scene} colors={colors} front />
      <circle
        cx={pivot}
        cy="53"
        r={3.3 * clamp(finish * 2)}
        fill="white"
        stroke="#213B5A"
        strokeOpacity=".15"
      />
      <Spark
        x={pivot + 28}
        y={22 - 5 * finish}
        size={8 * arc(finish) + 3 * finish}
      />
      <Spark x={pivot - 16} y={18} size={6 * arc(finish)} />
    </svg>
  );
}

export function PaletteRun({ palette }: { palette: Palette }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [time, setTime] = useState(0);
  useLayoutEffect(() => {
    const track = ref.current!;
    function measure() {
      setWidth(Math.round((track.clientWidth * 72) / track.clientHeight));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    setTime(0);
    // Keep the finished palette on screen before fading back to the first frame.
    const controls = animate(0, cycle, {
      duration: reduced ? cycle * 1.5 : cycle,
      repeat: Infinity,
      ease: "linear",
      autoplay: false,
      onUpdate: setTime,
    });
    let inView = false;
    function updatePlayback() {
      if (inView && !document.hidden) controls.play();
      else controls.pause();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.5;
        updatePlayback();
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current!);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      document.removeEventListener("visibilitychange", updatePlayback);
      observer.disconnect();
      controls.stop();
    };
  }, [palette.id, reduced]);
  const colors = ["strong", "accent", "display"].map(
    (key, i) =>
      (
        palette.colors.find((c) => c.key === key) ??
        palette.colors[Math.round((palette.colors.length - 1) * (1 - i / 2))]
      ).value,
  );
  return (
    <div className="palette-run" ref={ref} aria-hidden="true">
      {width > 0 && <Scene colors={colors} width={width} time={time} />}
    </div>
  );
}
