import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
// Reads POSTS.json (up to 4 X post URLs), validates and dedupes them,
// writes the summary list to /output/posts.txt for the grader.
try {
  const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
  const raw: string[] = Array.isArray(data.posts) ? data.posts : [];
  const urlRe = /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/;
  const posts = [...new Set(raw.map((p) => String(p).trim()).filter((p) => urlRe.test(p)))].slice(0, 4);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/posts.txt", posts.join("\n") + "\n");
  console.log(`posts: ${posts.length}`);
  if (posts.length === 0) console.log("warning: no valid post URLs");
} catch (e) {
  console.log("no POSTS.json yet");
}
