import test from "node:test";
import assert from "node:assert/strict";
import { calculateSavings } from "../src/assets/js/night-shift-savings.js";

const cases = [
  { name: "defaults", input: [3, 18, 5], expected: [13, 39, 2028, 169, 2808, 780] },
  { name: "five shifts with twelve dollars saved per shift", input: [5, 20, 8], expected: [12, 60, 3120, 260, 5200, 2080] },
  { name: "zero shifts", input: [0, 18, 5], expected: [13, 0, 0, 0, 0, 0] },
  { name: "all zero", input: [0, 0, 0], expected: [0, 0, 0, 0, 0, 0] },
  { name: "equal costs", input: [3, 5, 5], expected: [0, 0, 0, 0, 780, 780] },
  { name: "free packing", input: [3, 18, 0], expected: [18, 54, 2808, 234, 2808, 0] },
  { name: "negative savings", input: [3, 5, 12], expected: [-7, -21, -1092, -91, 780, 1872] },
  { name: "free purchasing", input: [3, 0, 5], expected: [-5, -15, -780, -65, 0, 780] },
  { name: "decimal costs and shifts", input: [3.5, 18.75, 5.25], expected: [13.5, 47.25, 2457, 204.75, 3412.5, 955.5] },
  { name: "hundredth of a shift", input: [3.25, 18, 5], expected: [13, 42.25, 2197, 2197 / 12, 3042, 845] },
  { name: "do not round weekly cents before annualizing", input: [1.1, 0.02, 0.01], expected: [0.01, 0.011, 0.572, 0.572 / 12, 1.144, 0.572] },
  { name: "maximum", input: [7, 200, 0], expected: [200, 1400, 72800, 72800 / 12, 72800, 0] },
  { name: "maximum negative", input: [7, 0, 200], expected: [-200, -1400, -72800, -72800 / 12, 0, 72800] }
];

for (const { name, input, expected } of cases) {
  test(name, () => {
    const result = calculateSavings({ shifts: input[0], purchasing: input[1], packing: input[2] });
    const keys = ["perShift", "weekly", "annual", "monthly", "annualPurchasing", "annualPacking"];
    keys.forEach((key, index) => assert.ok(Math.abs(result[key] - expected[index]) < 0.0000001, `${key}: ${result[key]} vs ${expected[index]}`));
  });
}

test("no negative zero when shifts are zero", () => {
  const result = calculateSavings({ shifts: 0, purchasing: 5, packing: 12 });
  for (const key of ["weekly", "annual", "monthly"]) assert.equal(Object.is(result[key], -0), false);
});

test("reject invalid, excessive, and over-precision values", () => {
  const defaults = { shifts: 3, purchasing: 18, packing: 5 };
  for (const key of Object.keys(defaults)) {
    for (const value of [-1, NaN, Infinity, -Infinity, undefined, null, "3", true, 1.005]) {
      assert.throws(() => calculateSavings({ ...defaults, [key]: value }), RangeError);
    }
  }
  assert.throws(() => calculateSavings({ ...defaults, shifts: 7.01 }), RangeError);
  assert.throws(() => calculateSavings({ ...defaults, purchasing: 200.01 }), RangeError);
  assert.throws(() => calculateSavings({ ...defaults, packing: 200.01 }), RangeError);
});
