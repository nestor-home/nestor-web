/**
 * Components hold no sentence: every visible word comes from the Fluent catalogues. This guard
 * reads the markup of the Astro components and fails on any text node
 * or human-facing attribute (alt, aria-label, title, placeholder) written as a literal.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { files } from "./files";
import { literals } from "./literals";

describe("components", () => {
  it("contain no hard-coded sentences", () => {
    const offenders = files("src/components", /\.astro$/)
      .concat(files("src/layouts", /\.astro$/))
      .flatMap((file) => literals(readFileSync(file, "utf8")).map((text) => `${file}: ${text}`));
    expect(offenders).toEqual([]);
  });

  it("the guard catches a literal sentence", () => {
    expect(literals('---\nconst a = 1;\n---\n<p>Hello there</p><img alt="A picture" />')).toEqual([
      "Hello there",
      "A picture",
    ]);
    expect(literals('<p>{t("x")}</p>')).toEqual([]);
  });
});
