import { describe, test, expect } from "vitest";
import { findMax } from "../function/findMax.js";

// RED TEST FAIL
describe("findMax function", () => {
  test("[13, 20, 50], max is  50", () => {
    expect(findMax([13, 20, 50])).toBe(13);
  });
});
// GREEN TEST PASS
describe("findMax function", () => {
  test("[13, 20, 50], max is  50", () => {
    expect(findMax([13, 20, 50])).toBe(50);
  });
});
