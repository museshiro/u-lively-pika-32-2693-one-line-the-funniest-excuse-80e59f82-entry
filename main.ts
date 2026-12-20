import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "I sneezed so hard my smartwatch asked if I'd been in a car crash, so I'm taking that as medical advice and staying home.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  const fallback = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, entry + "\n", "utf8");
}
