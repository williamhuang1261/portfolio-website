import { describe, expect, it } from "vitest";
import { isTheme, oppositeTheme, THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme";

describe("theme", () => {
  it("accepts only known themes", () => {
    expect(isTheme("light")).toBe(true);
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("sepia")).toBe(false);
    expect(isTheme(undefined)).toBe(false);
  });

  it("toggles between light and dark", () => {
    expect(oppositeTheme("light")).toBe("dark");
    expect(oppositeTheme("dark")).toBe("light");
  });

  it("init script reads the same storage key the toggle writes", () => {
    expect(themeInitScript).toContain(`localStorage.getItem("${THEME_STORAGE_KEY}")`);
  });
});
