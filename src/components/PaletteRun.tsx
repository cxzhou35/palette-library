import { useLayoutEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { animate, useReducedMotion } from "motion/react";
import { type Palette } from "../lib/palettes";
import { Kitten } from "./Kitten";
import "./palette-run.css";

const duration = 4.85;
const runStart = 0.24;
const runLength = 3.07;
const stops = [0.16, 0.47, 0.78];
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const arc = (t: number) => 4 * t * (1 - t);
const smooth = (t: number) => t * t * (3 - 2 * t);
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

interface StoneProps {
  index: number;
  color: string;
  time: number;
  catX: number;
  position: number;
  pivot: number;
}
function Stone({ index, color, time, catX, position, pivot }: StoneProps) {
  const hit = time - runStart - runLength * stops[index];
  const caught = clamp(hit / 0.62);
  const flight = clamp((time - 3.29 - index * 0.18) / 0.78);
  const unfold = smooth(clamp((flight - 0.67) / 0.33));
  // Each pebble vaults over the kitten, trails its tail, then fans out around one pin.
  const trailX = Math.max(11, catX - 83) + index * 18;
  const trailY = 39 + 2 * Math.sin(time * 9 - index * 1.4);
  const liftX =
    hit < 0
      ? position
      : mix(catX + 21, trailX, smooth(clamp((caught - 0.23) / 0.77))) +
        25 * arc(caught);
  const x = mix(liftX, pivot, smooth(flight));
  const y =
    mix(mix(52, trailY, caught) - 36 * arc(caught), 53, flight) -
    35 * arc(flight);
  const tilt = mix(
    -15 + 20 * Math.sin(index + time * 4) * caught,
    [-9, 32, 73][index],
    unfold,
  );
  const height = 13 + 26 * unfold;
  return (
    <>
      <ellipse
        cx={position}
        cy="60"
        rx="11"
        ry="1.7"
        fill="#233D5A"
        opacity={0.12 * (1 - caught)}
      />
      <g transform={translate(x, y) + " rotate(" + tilt + ")"}>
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
      <Spark
        x={catX + 52}
        y={39 - 10 * caught}
        size={6 * arc(clamp(hit / 0.4))}
      />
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
  const progress = clamp((time - runStart) / runLength);
  const start = 48,
    end = width - 87;
  const catX = mix(start, end, progress);
  const positions = stops.map((stop) => mix(start, end, stop) + 21);
  const sit = smooth(clamp((time - 3.28) / 0.4));
  const phase =
    progress * Math.PI * 2 * Math.max(4, Math.round((end - start) / 76));
  const bounce = Math.sin(phase) ** 2 * (1 - sit);
  const reach = Math.max(
    ...stops.map((stop) => arc(clamp((progress - stop + 0.045) / 0.085))),
  );
  const pivot = end + 42;
  const finish = clamp((time - 4.22) / 0.46);
  const stepCount = Math.ceil((end - start) / 39);
  return (
    <svg viewBox={"0 0 " + width + " 72"} aria-hidden="true">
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
      {colors.map((color, i) => (
        <Stone
          key={i}
          color={color}
          index={i}
          time={time}
          catX={catX}
          position={positions[i]}
          pivot={pivot}
        />
      ))}
      <g transform={translate(Math.round(catX), 60)}>
        <Kitten
          phase={phase}
          sit={sit}
          reach={reach}
          blink={time > 4.26 && time < 4.42}
        />
      </g>
      <circle
        cx={pivot}
        cy="53"
        r={3.3 * smooth(clamp(finish * 2))}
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
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [time, setTime] = useState(reduced ? duration : 0);
  const [replay, setReplay] = useState(0);
  const requested = useRef(false);
  const finished = time >= duration;
  useLayoutEffect(() => {
    const button = ref.current!;
    function measure() {
      setWidth(Math.round((button.clientWidth * 72) / button.clientHeight));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(button);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    // A deliberate click opts into this run only, even with reduced motion.
    const manual = requested.current;
    requested.current = false;
    if (reduced && !manual) {
      setTime(duration);
      return;
    }
    setTime(0);
    const controls = animate(0, duration, {
      duration,
      ease: "linear",
      autoplay: false,
      onUpdate: setTime,
      onComplete: () => setTime(duration),
    });
    // A background tab or an offscreen header must not use up the single run.
    let inView = false;
    function updatePlayback() {
      if (controls.state === "finished") return;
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
  }, [palette.id, replay, reduced]);
  const colors = ["strong", "accent", "display"].map(
    (key, i) =>
      (
        palette.colors.find((c) => c.key === key) ??
        palette.colors[Math.round((palette.colors.length - 1) * (1 - i / 2))]
      ).value,
  );
  return (
    <button
      type="button"
      className="palette-run"
      ref={ref}
      aria-label="Play the cat collecting colors"
      title={finished ? "Play animation" : "Restart animation"}
      onClick={() => {
        requested.current = true;
        setReplay((n) => n + 1);
      }}
    >
      {width > 0 && <Scene colors={colors} width={width} time={time} />}
      {finished && (
        <span className="cat-play" aria-hidden="true">
          <Play size={14} fill="currentColor" />
        </span>
      )}
    </button>
  );
}
