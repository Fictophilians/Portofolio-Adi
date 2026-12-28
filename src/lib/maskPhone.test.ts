import { describe, expect, it } from "vitest";
import { maskPhone } from "./maskPhone";

describe("maskPhone", () => {
  it("masks 6 middle digits of an Indonesian formatted number while keeping separators", () => {
    expect(maskPhone("+62 856-9263-1896")).toBe("+62 856-****-**96");
  });

  it("masks plain digits without separators", () => {
    expect(maskPhone("6285692631896")).toBe("62856******96");
  });

  it("supports custom leading and trailing visible counts", () => {
    expect(maskPhone("+62 856-9263-1896", 5, 4)).toBe("+62 856-****-1896");
  });

  it("leaves short or non-digit values unchanged", () => {
    expect(maskPhone("1234567")).toBe("1234567");
    expect(maskPhone("")).toBe("");
    expect(maskPhone("N/A")).toBe("N/A");
  });
});
