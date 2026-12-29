import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
// Reads POSTS.json (up to 4 X post URLs), validates them, writes summary to /output.
try {
  const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
  const raw: string[] = Array.isArray(data.posts) ? data.posts : [];
  const posts = [...new Set(raw.filter((p) => /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(p)))].slice(0, 4);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/posts.txt", posts.join("\n") + "\n");
  console.log(`posts: ${posts.length}`);
  if (posts.length === 0) console.log("warning: no valid post URLs");
} catch (e) {
  console.log("no POSTS.json yet");
}
