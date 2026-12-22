import { copyFile, glob, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

// Each docs page is also served as markdown at its own URL plus ".md".
const source = "out/llms.mdx/docs";

for await (const file of glob("**/content.md", { cwd: source })) {
  const target = `${join("out/docs", dirname(file))}.md`;
  await mkdir(dirname(target), { recursive: true });
  await copyFile(join(source, file), target);
}
