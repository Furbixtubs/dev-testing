import { describe, test, expect } from "vitest";
import { multiply } from "../function/multiply.js";

// RED TEST FAIL
describe("multiply function", () => {
  test("Should return 6 on multiply 2 and 3", () => {
    expect(multiply(2, 3)).toBe(600);
  });
});

// GREEN TEST PASS
describe("multiply function", () => {
  test("Should return 6 on multiply 2 and 3", () => {
    expect(multiply(2, 3)).toBe(6);
  });
});
