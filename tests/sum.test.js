import { describe, test, expect } from "vitest";
import { sum } from "../function/sum.js";

// RED TEST FAIL
describe("add function", () => {
  test("Should return 3 on adding 1 and 2", () => {
    expect(sum(1, 3)).toBe(3);
  });
});

// GREEN TEST PASS
describe("add function", () => {
  test("Should return 3 on adding 1 and 2", () => {
    expect(sum(1, 3)).toBe(4);
  });
});
