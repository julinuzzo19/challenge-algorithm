import { test } from "node:test";
import assert from "node:assert";
import { route } from ".";

const cases = [
  {
    venues: [120, 80, 40, 60],
    target: 100,
    expected: [2, 3],
    label: "Happy path",
  },
  {
    venues: [120, 80, 40, 60],
    target: 180,
    expected: [0, 3],
    label: "The target is larger than any single venue's shares",
  },
  {
    venues: [120, 80, 40, 60],
    target: 30,
    expected: [],
    label: "No valid pairs exist",
  },

  {
    venues: [100, 50, 200, 45, 130],
    target: 40,
    expected: [],
    label: "The target is smaller than the smallest venue's shares",
  },
  {
    venues: [50, 80, 50, 60],
    target: 100,
    expected: [0, 2],
    label: "Duplicated values in venues should not affect the output",
  },
];

for (const { venues, target, expected, label } of cases) {
  test(label, () => {
    assert.deepEqual(route(venues, target), expected);
  });
}

test("Multiple valid pairs exist (only one should be returned)", () => {
  const venues = [120, 80, 40, 60, 150, 30];
  const target = 180;
  const expected = [
    [0, 3],
    [1, 4],
  ];

  const result = route(venues, target);
  assert.ok(
    expected.some((pair) => pair[0] === result[0] && pair[1] === result[1]),
  );
});
