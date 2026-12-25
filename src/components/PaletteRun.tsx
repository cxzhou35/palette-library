import { useLayoutEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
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
const colors = ["var(--back)", "var(--middle)", "var(--front)"];
const fanSize = 1.25;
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
        {unfold > 0 && (
          <use
            href="#feather"
            fill={color}
            transform={`scale(${unfold * fanSize})`}
          />
        )}
        {unfold < 1 && (
          <g transform={`scale(${1 - unfold})`}>
            <path
              d="M-2-9a2 2 0 1 1 4 0M-3-7H3"
              stroke="#AE752D"
              strokeWidth="1.3"
              fill="none"
            />
            <rect x="-2.5" y="-9" width="5" height="3" rx=".7" fill="#E7AD49" />
            <circle
              r="7.25"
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
        )}
      </g>
      <Spark x={x + 10} y={y - 9} size={5 * glint} />
    </>
  );
}

function Scene({ width, time }: { width: number; time: number }) {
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
      viewBox={"0 -3 " + width + " 72"}
      aria-hidden="true"
      opacity={clamp(Math.min(time, cycle - time) / fade)}
    >
      <g fill="#91AEC8" className="motion-reduce:hidden">
        {Array.from({ length: Math.ceil(width / 35) }, (_, i) => {
          const x = i * 35 + 15 + 8 * Math.sin(time * 1.8 + i);
          const y = ((i * 47 + time * (10 + (i % 4) * 3)) % 72) - 6;
          return (
            <g
              key={i}
              transform={translate(x, y)}
              opacity={0.7 * clamp(Math.min(y, 60 - y) / 12)}
            >
              {i % 4 === 1 ? (
                <path
                  fill="none"
                  stroke="#91AEC8"
                  d="M0-3V3M-2.6-1.5L2.6 1.5M-2.6 1.5L2.6-1.5"
                />
              ) : (
                <circle r={i % 2 ? 1.6 : 1.1} />
              )}
            </g>
          );
        })}
      </g>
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
      {scene.action.fan > 0 && (
        <use
          href="#feather-pin"
          transform={`${translate(pivot, 53)} scale(${scene.action.fan * fanSize})`}
        />
      )}
      <Spark
        x={pivot + 28}
        y={22 - 5 * finish}
        size={8 * arc(finish) + 3 * finish}
      />
      <Spark x={pivot - 16} y={18} size={6 * arc(finish)} />
    </svg>
  );
}

export function PaletteRun() {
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
  }, [reduced]);
  return (
    <div className="palette-run" ref={ref} aria-hidden="true">
      {width > 0 && <Scene width={width} time={time} />}
    </div>
  );
}
