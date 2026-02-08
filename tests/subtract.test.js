import { describe, test, expect } from "vitest";
import { subtract } from "../function/subtract.js";

// RED TEST FAIL
describe("subtract function", () => {
  test("Should return 3 on adding 5 and 2", () => {
    expect(subtract(5, 2)).toBe(2);
  });
});

// GREEN TEST PASS
describe("subtract function", () => {
  test("Should return 3 on adding 5 and 2", () => {
    expect(subtract(5, 2)).toBe(3);
  });
});
