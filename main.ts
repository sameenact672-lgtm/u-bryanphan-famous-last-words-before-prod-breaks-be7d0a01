import { mkdirSync, writeFileSync } from "node:fs";

const lastWords = "My confidence was 99%; the missing 1% had root access.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords + "\n", "utf8");
console.log(lastWords);
