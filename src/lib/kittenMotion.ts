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
// Unpack the last stone first, leaving room for the next one closer to the cat.
const takeTime = 1.2;
export const unpackAt = arrival.map((_, i) => home + 0.42 + (2 - i) * takeTime);
export const sweepAt = unpackAt[0] + takeTime + 0.16;
export const cycle = sweepAt + 2.35;
const pin = 39;
const ground = 54;
const slots = [21, 33, 45];

function ending(time: number) {
  const index = unpackAt.findIndex((at) => time >= at && time < at + takeTime);
  const t = index < 0 ? -1 : time - unpackAt[index];
  const dip = ramp(t, 0, 0.2);
  const pull = ramp(t, 0.23, 0.46);
  const carry = ramp(t, 0.45, 0.86);
  const slide = ramp(t, 0.86, 1.03);
  const letGo = ramp(t, 1.03, takeTime);
  const sweep = ramp(time, sweepAt + 0.16, sweepAt + 0.62);
  const fan = ramp(time, sweepAt + 0.52, sweepAt + 1.04);
  const press =
    ramp(time, sweepAt, sweepAt + 0.16) -
    ramp(time, sweepAt + 0.83, sweepAt + 1.12);
  const reach = dip - letGo + press;
  const lean = (carry - letGo) * ((index + 1) / 3) + sweep * press;
  return {
    index,
    dip,
    pull,
    carry,
    slide,
    letGo,
    sweep,
    fan,
    press,
    reach,
    lean,
  };
}

// Use a single hand position for the sprite and its load. The wrist clears the
// mouth first, then lowers to the floor. Only the last push is horizontal.
function handPose(
  action: ReturnType<typeof ending>,
  pocketX: number,
  pocketY: number,
  shift: number,
) {
  const { index, pull, carry, slide, sweep, press } = action;
  if (index < 0) {
    return { x: mix(slots[0], pin, sweep) - shift - 5, y: 52 - 3 * press };
  }
  const x = mix(pocketX, mix(slots[0], slots[index], slide) - shift, carry);
  const y = mix(pocketY + 8 - 15 * pull, ground, ramp(carry, 0.24, 1));
  return {
    x: x + mix(4, -6, carry),
    y: y + mix(-4, 3, pull) - 4 * carry,
    stone: { x, y },
  };
}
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
  const action = ending(time);
  const shift = action.lean * 6;
  const catX = startX + travel * distance + shift;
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
  const reach = ramp(t, -0.08, 0.19) - release + action.reach;
  const finalSit = ramp(time, home - 0.08, home + 0.38);
  const sit =
    finalSit -
    0.24 * action.lean +
    0.72 * (ramp(t, 0.21, 0.64) - ramp(t, 1.52, 1.87));
  const bounce = Math.sin(phase) ** 2 * (1 - sit);
  const pocketX = -6 - 3 * sit + 1.4 * Math.sin(phase - 0.25) * bounce;
  const pocketY = 29 + 3 * sit - 2.5 * bounce;
  // The same contact point drives both the front paw and the stone.
  const stoneX = mix(reachX + 5 * lift + 2 * look, pocketX, tuck);
  const stoneY =
    mix(53 - 23 * lift - 2 * look, pocketY - 6, tuck) +
    13 * drop +
    5 * arc(tuck);
  const hand = handPose(action, pocketX, pocketY, shift);
  const pawX = time >= home ? hand.x : stoneX - 1.5 + 6 * tuck;
  const pawY = time >= home ? hand.y : stoneY + 5.4 + 1.4 * lift - 10 * drop;
  const nod =
    6 * lean +
    2 * look +
    3 * tuck * (1 - release) +
    2 * (action.dip - action.pull) +
    4 * (action.carry - action.letGo) +
    3 * action.press;
  const blink =
    (t > 1.47 && t < 1.58) || (time > sweepAt + 1.16 && time < sweepAt + 1.31);
  const packed = arrival.map(
    (at, i) =>
      ramp(time - at, 1.51, 1.67) * (1 - ramp(time - unpackAt[i], 0.26, 0.43)),
  );
  const pulse = arc(clamp((t - 1.5) / 0.3)) + arc(action.pull) * 0.5;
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
    action,
    held: hand.stone,
    pivot: endX + pin,
    finish: ramp(time, sweepAt + 0.84, sweepAt + 1.3),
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
    action,
    held,
    pivot,
  } = scene;
  if (time >= unpackAt[index]) {
    if (index === action.index && held) {
      // The stone remains hidden inside the satchel until the paw lifts it.
      return {
        x: catX + held.x,
        y: held.y,
        angle: mix(-14, 0, action.carry),
        unfold: 0,
        scale: 0.8,
        glint: 0,
        shadow: action.carry * 0.85,
      };
    }
    // Slide the row together along the ground, then open the fan at its pin.
    const { sweep, fan } = action;
    return {
      x: pivot + (slots[index] - pin) * (1 - sweep),
      y: mix(ground, 53, fan),
      angle: [-9, 32, 73][index] * fan,
      unfold: fan,
      scale: 0.8 + 0.2 * fan,
      glint: 0,
      shadow: 0.85 * (1 - fan),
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
