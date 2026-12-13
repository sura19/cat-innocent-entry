// The Cat Is Innocent — entry program.
// Copies the finished picture (entry.png, held in this repository) to the
// output directory the grader provides. Node standard library only.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const source = join(here, "entry.png");
const bytes = statSync(source).size;
if (bytes > 1024 * 1024) throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate`);
copyFileSync(source, join(outDir, "entry.png"));
console.log(`entry.png (${bytes} bytes) handed in ->`, join(outDir, "entry.png"));
