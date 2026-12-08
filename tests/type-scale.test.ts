/**
 * Sizes come from the type scale (Tailwind's, plus the few steps declared once in global.css's
 * `@theme`): a component names `text-sm` or `var(--text-sm)`, never a size of its own.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { files } from "./files";

describe("the type scale", () => {
  it("is the only source of font sizes in components", () => {
    const sizes = files("src", /\.astro$/).flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .flatMap((line, i) =>
          [...line.matchAll(/text-\[\d[^\]]*\]|font-size:\s*[\d.]+rem/g)].map((m) => `${file}:${i + 1} ${m[0]}`),
        ),
    );
    expect(sizes).toEqual([]);
  });
});
