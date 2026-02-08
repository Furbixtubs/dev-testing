import { describe, test, expect } from "vitest";
import { palindrome } from "../function/palindrome.js";

// RED TEST FAIL
describe("palindrome function", () => {
  test("dad = dad", () => {
    expect(palindrome("dadda")).toBe(true);
  });
});

// GREEN TEST PASS
describe("palindrome function", () => {
  test("dad = dad", () => {
    expect(palindrome("dad")).toBe(true);
  });
});
