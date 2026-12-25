import test from "node:test";
import assert from "node:assert/strict";
import {
  arrival,
  cycle,
  home,
  journey,
  stonePose,
} from "../src/lib/kittenMotion.ts";

for (const width of [246, 440, 760, 1120]) {
  test(`Paws and pebbles meet on a ${width}-unit track`, () => {
    for (const [i, at] of arrival.entries()) {
      const stop = journey(width, at + 0.2);
      const inspect = journey(width, at + 0.87);
      const deposit = journey(width, at + 1.5);
      const packed = journey(width, at + 1.85);
      const stone = stonePose(inspect, i);
      assert.equal(stop.catX, inspect.catX);
      assert.equal(stop.catX, deposit.catX);
      assert.ok(Math.abs(stonePose(stop, i).x - stop.positions[i]) < 0.01);
      assert.ok(stone.y < 31 && stone.glint > 0.9);
      for (const pose of [stop, inspect, deposit]) {
        const { x, y } = stonePose(pose, i);
        assert.ok(Math.hypot(x - pose.catX - pose.pawX, y - pose.pawY) < 9);
      }
      assert.ok(
        Math.abs(stonePose(deposit, i).x - deposit.catX - deposit.pocketX) <
          0.01,
      );
      assert.equal(packed.packed[i], 1);
      assert.ok(stonePose(packed, i).y > packed.pocketY);
    }
  });
}
test("The satchel empties only after all pickups, and the colors fan out on one pin", () => {
  const bag = journey(640, home);
  assert.deepEqual(bag.packed, [1, 1, 1]);
  assert.deepEqual(
    arrival.map((_, i) => stonePose(bag, i)),
    [null, null, null],
  );
  const start = journey(640, home + 0.6);
  assert.ok(start.unpack[0] > 0 && !start.unpack[1] && !start.unpack[2]);
  const end = journey(640, cycle - 0.5);
  assert.deepEqual(end.packed, [0, 0, 0]);
  const fan = arrival.map((_, i) => stonePose(end, i));
  assert.ok(
    fan.every((c) => c.x === end.pivot && c.y === 53 && c.unfold === 1),
  );
  assert.deepEqual(
    fan.map((c) => c.angle),
    [-9, 32, 73],
  );
});
