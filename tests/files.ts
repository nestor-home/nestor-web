import { readdirSync } from "node:fs";
import { join } from "node:path";

/** Every file under `dir` whose name matches `name`, as a path from the repository's root. */
export function files(dir: string, name: RegExp): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((path) => name.test(path))
    .map((path) => join(dir, path));
}
