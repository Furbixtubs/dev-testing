import { describe, test, expect } from "vitest";
import { divide } from "../function/divide.js";

// RED TEST FAIL
describe("divide function", () => {
  test("Should return 6 on divide 12 and 2", () => {
    expect(divide(12, 2)).toBe(600);
  });
});

// GREEN TEST PASS
describe("divide function", () => {
  test("Should return 6 on divide 12 and 2", () => {
    expect(divide(12, 2)).toBe(6);
  });
});

// RETURN NULL
describe("divide function", () => {
  test("Should return 6 on divide 12 and 2", () => {
    expect(divide(12, 0)).toBe(null);
  });
});
