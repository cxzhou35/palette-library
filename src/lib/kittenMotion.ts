// Time is in seconds. Coordinates share the navigation SVG's 72-unit height.
export const clamp = (t: number) => Math.max(0, Math.min(1, t));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const arc = (t: number) => 4 * t * (1 - t);
const ease = (t: number) => t * t * (3 - 2 * t);
const ramp = (t: number, start: number, end: number) =>
  ease(clamp((t - start) / (end - start)));

const pause = 1.88;
const walks = [0.88, 1.12, 1.12, 0.9];
const stops = [0, 0.18, 0.48, 0.78, 1];
const start = 0.24;
export const arrival = walks
  .slice(0, 3)
  .map(
    (_, i) =>
      start + walks.slice(0, i + 1).reduce((a, b) => a + b, 0) + pause * i,
  );
export const home = arrival[2] + pause + walks[3];
export const cycle = home + 3.12;
const reachX = 27;

export function journey(width: number, time: number) {
  const startX = 48;
  const endX = width - 87;
  const distance = endX - startX;
  const positions = stops
    .slice(1, 4)
    .map((stop) => startX + stop * distance + reachX);
  let travel = 0,
    turns = 0;
  walks.forEach((duration, i) => {
    const elapsed = time - (i === 0 ? start : arrival[i - 1] + pause);
    const fraction = stops[i + 1] - stops[i];
    // Ease into and out of each stop. Complete whole strides so the paws plant.
    const step = ramp(elapsed, 0, duration);
    travel += fraction * step;
    turns += step * Math.max(1, Math.round((fraction * distance) / 66));
  });
  const catX = startX + travel * distance;
  const phase = turns * 2 * Math.PI;
  const active = arrival.findIndex(
    (at) => time >= at - 0.12 && time < at + pause,
  );
  const t = active < 0 ? -1 : time - arrival[active];
  const lean = ramp(t, -0.1, 0.2) - ramp(t, 0.24, 0.53);
  const lift = ramp(t, 0.21, 0.63);
  const look = arc(clamp((t - 0.62) / 0.52));
  const tuck = ramp(t, 1.07, 1.49);
  const drop = ramp(t, 1.46, 1.68);
  const release = ramp(t, 1.55, 1.82);
  const reach = ramp(t, -0.08, 0.19) - release;
  const finalSit = ramp(time, home - 0.08, home + 0.38);
  const sit = finalSit + 0.72 * (ramp(t, 0.21, 0.64) - ramp(t, 1.52, 1.87));
  const bounce = Math.sin(phase) ** 2 * (1 - sit);
  const pocketX = -6 - 3 * sit + 1.4 * Math.sin(phase - 0.25) * bounce;
  const pocketY = 29 + 3 * sit - 2.5 * bounce;
  // The same contact point drives both the front paw and the stone.
  const stoneX = mix(reachX + 5 * lift + 2 * look, pocketX, tuck);
  const stoneY =
    mix(53 - 23 * lift - 2 * look, pocketY - 6, tuck) +
    13 * drop +
    5 * arc(tuck);
  const pawX = stoneX - 1.5 + 6 * tuck;
  const pawY = stoneY + 5.4 + 1.4 * lift - 10 * drop;
  const nod =
    6 * lean +
    2 * look +
    3 * tuck * (1 - release) -
    ramp(time, home + 0.35, home + 0.62) * 2 +
    ramp(time, home + 1.35, home + 1.76) * 2;
  const blink =
    (t > 1.47 && t < 1.58) || (time > home + 1.9 && time < home + 2.05);
  const unpack = arrival.map((_, i) =>
    clamp((time - home - 0.44 - i * 0.32) / 0.92),
  );
  const packed = arrival.map(
    (at, i) => ramp(time - at, 1.51, 1.67) * (1 - ramp(unpack[i], 0, 0.18)),
  );
  const pulse =
    arc(clamp((t - 1.5) / 0.3)) +
    unpack.reduce((n, u) => n + arc(clamp(u * 4)), 0);
  const bagScale = 1 + packed.reduce((a, b) => a + b, 0) * 0.045 + 0.1 * pulse;
  return {
    time,
    phase,
    catX,
    positions,
    active,
    look,
    tuck,
    drop,
    lift,
    stoneX,
    stoneY,
    pawX,
    pawY,
    reach,
    sit,
    bounce,
    nod,
    blink,
    pocketX,
    pocketY,
    packed,
    bagScale,
    unpack,
    pivot: endX + 42,
    finish: ramp(time, home + 1.87, home + 2.32),
  };
}

export type Journey = ReturnType<typeof journey>;
export function stonePose(scene: Journey, index: number) {
  const {
    time,
    positions,
    active,
    catX,
    stoneX,
    stoneY,
    look,
    tuck,
    drop,
    lift,
    unpack,
    pivot,
    pocketX,
    pocketY,
  } = scene;
  const flight = unpack[index];
  if (flight > 0) {
    const unfold = ramp(flight, 0.65, 1);
    return {
      x: mix(catX + pocketX, pivot, ease(flight)),
      y: mix(pocketY, 53, flight) - 32 * arc(flight),
      angle: mix(-18, [-9, 32, 73][index], unfold),
      unfold,
      scale: ramp(flight, 0, 0.15),
      glint: 0,
      shadow: 0,
    };
  }
  if (index === active && time >= arrival[index]) {
    return {
      x: catX + stoneX,
      y: stoneY,
      angle: -15 + 30 * look - 25 * tuck,
      scale: 1 - 0.42 * drop,
      glint: look,
      unfold: 0,
      shadow: 1 - lift,
    };
  }
  if (time > arrival[index]) return null;
  return {
    x: positions[index],
    y: 53,
    angle: -15,
    scale: 1,
    glint: 0,
    unfold: 0,
    shadow: 1,
  };
}
