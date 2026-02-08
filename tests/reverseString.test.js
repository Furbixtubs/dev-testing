import { describe, test, expect } from "vitest";
import { reverseString } from "../function/reverseString.js";

// RED TEST FAIL
describe("reverseString function", () => {
  test("dog", () => {
    expect(reverseString("dogg")).toBe("god");
  });
});

// GREEN TEST PASS
describe("reverseString function", () => {
  test("dog", () => {
    expect(reverseString("dog")).toBe("god");
  });
});
