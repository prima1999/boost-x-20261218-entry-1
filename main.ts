// Copies the Boost X post list into the output folder, byte for byte.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const entryName = "Boost X Daily 20261218";
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsFile = "POSTS.json";
const sourcePath = join(sourceDir, postsFile);
const targetPath = join(targetDir, postsFile);
mkdirSync(targetDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`${entryName}: copied ${postsFile} to ${targetPath}.`);
