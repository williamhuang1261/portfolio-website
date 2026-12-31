import { describe, expect, it } from "vitest";
import { experience, education } from "@/content/profile";
import { formatMonth, formatPeriod } from "@/lib/format";

describe("formatMonth", () => {
  it("formats YYYY-MM", () => {
    expect(formatMonth("2026-05")).toBe("May 2026");
    expect(formatMonth("2024-12")).toBe("Dec 2024");
  });

  it("rejects malformed dates", () => {
    expect(() => formatMonth("2026-13")).toThrow();
    expect(() => formatMonth("May 2026")).toThrow();
  });
});

describe("formatPeriod", () => {
  it("shows Present without an end", () => {
    expect(formatPeriod("2025-04")).toBe("Apr 2025 – Present");
    expect(formatPeriod("2026-05", "2026-08")).toBe("May 2026 – Aug 2026");
  });
});

describe("profile dates", () => {
  it("are all valid and never end before they start", () => {
    for (const item of [...experience, ...education]) {
      expect(() => formatPeriod(item.start, item.end)).not.toThrow();
      if (item.end) expect(item.end >= item.start).toBe(true);
    }
  });
});
