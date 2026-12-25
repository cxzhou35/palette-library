import type { Journey } from "../lib/kittenMotion";
// Coordinates are sprite pixels. The paws land on row 30, independently of the
// shoulder bounce. Rasterize each pose once and reuse the resulting SVG paths.
const colors = {
  o: "#886E63", // outer contour
  s: "#CCB2A5", // far legs
  m: "#E7D3C6",
  f: "#F4E6DA",
  w: "#FFF6E9",
  h: "#FFFCF5",
  p: "#EEB4A6",
  n: "#CA786C",
  e: "#503833",
  a: "#BD803F",
};
type Ink = keyof typeof colors;
type Point = [number, number];
type Joint = [number, number, number, number, number, number];

// Elbow/knee, wrist/hock, toes. X is relative to the shoulder or hip.
// The first four poses plant a paw, then the wrist folds for the return.
const front: Joint[] = [
  [1, 20, 6, 26, 8, 29],
  [0, 21, 3, 26, 4, 29],
  [-2, 21, 0, 26, 0, 29],
  [-3, 21, -3, 26, -4, 29],
  [-4, 21, -6, 26, -7, 28],
  [-4, 21, -2, 24, -2, 26],
  [-2, 21, 4, 24, 4, 26],
  [0, 20, 7, 23, 8, 25],
];
const rear: Joint[] = [
  [4, 21, 1, 25, 6, 29],
  [3, 21, -1, 25, 2, 29],
  [2, 21, -3, 25, -2, 29],
  [0, 21, -6, 25, -6, 29],
  [-2, 21, -8, 25, -10, 28],
  [-1, 21, -6, 24, -6, 26],
  [3, 20, 0, 23, 1, 25],
  [5, 20, 3, 24, 6, 26],
];
const face = [
  "...o.....o",
  "..owo...ofo",
  ".owpo..owfo",
  ".owppoowwfo",
  "owwppwwwwwo",
  "wwwwwwwwwwwo",
  "wwwwwwweeewo",
  "wwwwwwwehewo",
  "wwwwwwwaaewwon",
  "wwwwwfwwwwwhho",
  "fwwwfwwwhhhho",
  "ffmffhhhhhoo",
  "fffmmmoooo",
];
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
function drawPose(
  frame: number,
  sit: number,
  reach: number,
  blink: boolean,
  pawX: number,
  pawY: number,
  nod: number,
  swish: number,
) {
  const stride = (frame * Math.PI) / 4;
  const lift = Math.round((1 - sit) * Math.sin(stride) ** 2 * 2);
  const pixels = new Map<number, Ink>();
  const key = (x: number, y: number) => y * 100 + x;
  function put(x: number, y: number, c: Ink) {
    pixels.set(key(Math.round(x), Math.round(y)), c);
  }
  function oval(x: number, y: number, rx: number, ry: number, c: Ink) {
    for (let j = Math.ceil(y - ry); j <= y + ry; j++) {
      const span = rx * Math.sqrt(Math.max(0, 1 - ((j - y) / ry) ** 2));
      for (let i = Math.ceil(x - span); i <= x + span; i++) put(i, j, c);
    }
  }
  function brush(points: Point[], r: number, c: Ink) {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      const count = Math.max(1, Math.ceil(Math.hypot(x - u, y - v) * 2));
      for (let j = 0; j <= count; j++)
        oval(mix(x, u, j / count), mix(y, v, j / count), r, r, c);
    }
  }
  function leg(isFront: boolean, near: boolean) {
    const x = isFront ? mix(38, 35, sit) : mix(21, 25, sit);
    const joints = isFront ? front : rear;
    const position = frame + (near ? 0 : 4) + (isFront ? 2 : 4);
    const n = Math.floor(position) % 8;
    const pose = joints[n].map((v, i) =>
      mix(v, joints[(n + 1) % 8][i], position % 1),
    );
    const seated = isFront ? [0, 21, 0, 26, 0, 29] : [4, 24, 0, 28, 5, 29];
    const point = (i: number): Point => [
      x + mix(pose[i], seated[i] + (near ? 0 : 2), sit),
      mix(pose[i + 1], seated[i + 1], sit),
    ];
    const knee = point(0),
      ankle = point(2),
      toe = point(4);
    if (isFront && near) {
      // Fold the wrist under the pebble and bend the elbow on the way back.
      const targetX = 30 + pawX / 1.5;
      const targetY = 31 + (pawY - 60) / 1.5;
      const bend = Math.min(1, Math.max(0, (29 - targetY) / 10));
      knee[0] = mix(knee[0], x + (targetX - x) * 0.38, reach);
      knee[1] = mix(knee[1], Math.max(19, 21 - 2 * bend), reach);
      ankle[0] = mix(ankle[0], mix(knee[0], targetX, 0.65), reach);
      ankle[1] = mix(ankle[1], mix(knee[1], targetY, 0.7) + bend, reach);
      toe[0] = mix(toe[0], targetX, reach);
      toe[1] = mix(toe[1], targetY, reach);
    }
    const hip: Point = [x, 16 - lift + sit * (isFront ? 0 : 5)];
    const shade = near ? "f" : "s";
    const fur = near ? "w" : "m";
    brush([hip, knee], isFront ? 2.7 : 3.7, shade);
    brush([knee, ankle, toe], 1.85, shade);
    brush(
      [hip, knee, ankle, toe].map(([x, y]): Point => [x - 0.35, y - 0.65]),
      1.45,
      fur,
    );
    oval(toe[0] + 0.7, toe[1], 2.15, 1.35, fur);
    put(toe[0] + 1, toe[1] + 1, near ? "m" : "s");
  }
  const tailUp: Point[] = [
    [18, 13],
    [12, 13],
    [7, 12],
    [4, 10],
    [2, 7],
    [2, 4],
    [4, 2],
    [7, 1],
    [9, 2],
  ];
  const tailDown: Point[] = [
    [26, 25],
    [23, 28],
    [19, 29],
    [14, 29],
    [10, 28],
    [8, 27],
    [7, 25],
    [8, 23],
    [10, 23],
  ];
  const tail = tailUp.map(([x, y], i): Point => [
    mix(x, tailDown[i][0], sit),
    mix(
      y - lift + Math.sin(stride + i * 0.22) * i * 0.22,
      tailDown[i][1],
      sit,
    ) +
      swish * (i / 8) ** 2,
  ]);
  brush(tail, 1.85, "m");
  brush(
    tail.map(([x, y]) => [x, y - 0.65]),
    1.42,
    "w",
  );
  leg(false, false);
  leg(true, false);
  // Arch of the back, belly, neck and haunches.
  const back: Point[] = [
    [mix(20, 25, sit), mix(14 - lift, 22, sit)],
    [mix(25, 28, sit), mix(14 - lift, 18, sit)],
    [mix(32, 31, sit), mix(15 - lift, 14, sit)],
    [mix(38, 34, sit), mix(14 - lift, 11, sit)],
  ];
  brush(back, 5.6, "m");
  brush(
    back.map(([x, y]) => [x, y - 1]),
    5,
    "w",
  );
  const hx = Math.round(mix(42, 31, sit) + nod * 0.24);
  const hy = Math.round(mix(-lift, -3, sit) + nod);
  const neck: Point[] = [back[3], [hx + 4, hy + 8]];
  brush(neck, 4.4, "f");
  brush(
    neck.map(([x, y]) => [x - 0.5, y - 1]),
    3.7,
    "w",
  );
  leg(false, true);
  leg(true, true);
  oval(back[0][0] + 0.6, back[0][1] + 1.6, 5.5, 5.5, "w");
  oval(back[3][0], back[3][1] + 0.6, 3.6, 4.6, "w");
  if (sit > 0.6)
    brush(
      [
        [30, 21],
        [32, 25],
        [32, 27],
      ],
      0.7,
      "m",
    );
  face.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === ".") return;
      if (blink && x >= 7 && x <= 9 && y >= 6 && y <= 8)
        c = y === 7 ? "e" : "w";
      const pitch = nod * 0.055;
      put(hx + x, hy + y + Math.round((x - 6) * pitch), c as Ink);
    }),
  );
  // Trace a one-pixel outline around the combined silhouette.
  for (const k of [...pixels.keys()]) {
    if (pixels.get(k) === "o" || pixels.get(k) === "n") continue;
    for (const step of [-1, 1, -100, 100])
      if (!pixels.has(k + step)) pixels.set(k + step, "o");
  }
  const paths = new Map<Ink, string>();
  for (const [k, c] of pixels) {
    if (pixels.get(k - 1) === c) continue;
    let length = 1;
    while (pixels.get(k + length) === c) length++;
    const y = Math.floor(k / 100);
    paths.set(
      c,
      (paths.get(c) ?? "") +
        "M" +
        (k - y * 100) +
        " " +
        y +
        "h" +
        length +
        "v1h-" +
        length +
        "Z",
    );
  }
  // Cache the accessories with the pose so the trim follows the head pixel for pixel.
  const swing = Math.round(2 * Math.sin(stride) * (1 - sit));
  const pom = Math.round(Math.sin(2 * stride - 0.6) * (1 - sit) - nod * 0.2);
  return (
    <>
      {[...paths].map(([color, d]) => (
        <path key={color} d={d} fill={colors[color]} />
      ))}
      <g transform={`translate(${hx} ${hy})`}>
        <g transform={`rotate(${nod * 3} 6 2)`} strokeLinejoin="round">
          <path
            fill="#D5363D"
            stroke="#882334"
            d="M-7 1V-1H-6V-2H-4V-3H-2V-4H4V-3H6V-2H8V0H9V2H-1V0H-4V1Z"
          />
          <path fill="#FF7361" d="M-3-2H-1V-3H3V-2H0V-1H-3Z" />
          <path fill="#A51D32" d="M-6 1V-1H-3V0H-1V2H-3V1Z" />
          <path
            fill="#FFFCF2"
            stroke="#9E7263"
            d="M-2 2H0V1H4V0H9V1H10V3H5V4H-2Z"
          />
          <path fill="#E7D3C6" d="M-1 3H5V2H9V3H5V4H-1Z" />
          <path
            fill={colors.w}
            stroke={colors.o}
            d="M-1 5V0H0V-2H2V0H3V2H4V5"
          />
          <path fill={colors.p} d="M0 4V1H1V2H2V3H3V5H0Z" />
          <g transform={`translate(-7 ${2 + pom})`}>
            <path
              fill="#FFF9EC"
              stroke="#9E7263"
              d="M-1-2H1V-1H2V1H1V2H-1V1H-2V-1H-1Z"
            />
            <path fill="#E7D3C6" d="M-1 1H1V2H-1Z" />
          </g>
        </g>
        <path d="M-2 9H0V11H2V12H6V14H1V13H-1V12H-2Z" fill="#217259" />
        <path d="M-1 13H2V15H-1V16H-4V14H-1Z" fill="#D5363D" />
        <g transform={`translate(5 13) rotate(${swing * 12 - nod * 2})`}>
          <path
            fill="#FFBD3D"
            stroke="#925322"
            d="M-1 0H1V1H2V4H1V5H-1V4H-2V1H-1Z"
          />
          <path fill="#FFF4B9" d="M-1 1H1V2H-1Z" />
          <path fill="#8E4821" d="M-1 3H1V4H-1Z" />
        </g>
      </g>
    </>
  );
}

const frames = new Map<string, ReturnType<typeof drawPose>>();
export function Kitten({ scene }: { scene: Journey }) {
  const { phase, sit, reach, blink, pawX, pawY, nod, time } = scene;
  const step = (Math.round((phase * 8) / Math.PI) % 16) / 2;
  const rest = Math.round(sit * 10) / 10;
  const paw = Math.round(reach * 8) / 8;
  const x = paw ? Math.round(pawX) : 0,
    y = paw ? Math.round(pawY) : 0;
  const pitch = Math.round(nod);
  const swish = Math.round(Math.sin(time * 5.4) * 1.5);
  const key = [step, rest, paw, blink, x, y, pitch, swish].join("-");
  if (!frames.has(key)) {
    if (frames.size >= 256) frames.delete(frames.keys().next().value!);
    frames.set(key, drawPose(step, rest, paw, blink, x, y, pitch, swish));
  }
  return (
    <g transform="scale(1.5) translate(-30 -31)" shapeRendering="crispEdges">
      {frames.get(key)}
    </g>
  );
}
