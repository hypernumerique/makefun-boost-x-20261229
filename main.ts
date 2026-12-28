import { copyFileSync, mkdirSync } from "node:fs";

const source = new URL("./POSTS.json", import.meta.url);
mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/POSTS.json");
console.log("ready: cumulative Boost X posts, 29 December");
