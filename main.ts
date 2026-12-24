// Boost-X 1224 entry printer.
//
// The entry itself is the four quote posts listed in POSTS.json next to
// this file. This program simply loads that list and prints it, so the
// grader can see exactly which posts the entry names. It uses only the
// Node standard library and never touches the network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface PostsFile {
  posts: string[];
}

function loadPosts(): string[] {
  // Resolve POSTS.json relative to this script, not the caller's cwd,
  // so the program works no matter where it is launched from.
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "POSTS.json"), "utf8");
  const parsed = JSON.parse(raw) as Partial<PostsFile>;

  if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
    throw new Error("POSTS.json must hold a non-empty posts array");
  }
  for (const post of parsed.posts) {
    if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
      throw new Error(`not an X post URL: ${String(post)}`);
    }
  }
  if (new Set(parsed.posts).size !== parsed.posts.length) {
    throw new Error("POSTS.json lists the same post twice");
  }
  return parsed.posts;
}

const posts = loadPosts();
console.log(`Boost-X entry posts (${posts.length}):`);
for (const [index, post] of posts.entries()) {
  console.log(`${index + 1}. ${post}`);
}
