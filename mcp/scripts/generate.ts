import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readWorkflowContent, renderModule } from "./content.ts";

const root = join(import.meta.dirname, "../..");
const output = join(import.meta.dirname, "../src/generated/content.ts");

const content = await readWorkflowContent(root);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, renderModule(content));

console.log(
  `Generated ${content.skills.length} skills, ${content.rules.length} rules, ${content.templates.length} templates`,
);
