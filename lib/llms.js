import fs from "fs";
import path from "path";

import matter from "gray-matter";

import getPostMetaData from "../components/getPostMetaData";
import { PAGE_DESCRIPTION, SITE } from "./site";

function postUrl(slug) {
  return `${SITE}/blog/${slug}`;
}

export function readPost(slug) {
  const file = path.join(process.cwd(), "posts", `${slug}.md`);
  return matter(fs.readFileSync(file, "utf8"));
}

export function buildLlmsIndex() {
  const posts = getPostMetaData();
  const lines = [
    "# Ninad Naik",
    "",
    `> ${PAGE_DESCRIPTION}`,
    "",
    "## Writing",
    `- [Essays](${SITE}): Homepage of this blog.`,
    `- [Full text](${SITE}/llms-full.txt): Every essay in plain text.`,
    `- [Portfolio](https://ninadnaik.me): Ninad Naik's canonical profile.`,
    `- [Tech blog](https://tech.ninadnaik.me): Separate technical writing.`,
    "",
    "## Essays",
  ];

  for (const post of posts) {
    const subtitle = (post.subtitle || "").replace(/\s+/g, " ").trim();
    const note = subtitle ? `: ${subtitle}` : "";
    lines.push(`- [${post.title}](${postUrl(post.slug)})${note}`);
  }

  lines.push(
    "",
    "## Profiles",
    "- [GitHub](https://github.com/ninadnaik10)",
    "- [LinkedIn](https://linkedin.com/in/ninadn)",
    "- [X](https://x.com/ninadnaik07)",
    "",
  );
  return lines.join("\n");
}

export function buildLlmsFull() {
  const posts = getPostMetaData();
  const lines = [
    "# Ninad Naik: essays and notes",
    "",
    `> ${PAGE_DESCRIPTION}`,
    "",
    "This file is the plain-text copy of the essays published at " +
      `${SITE}. The canonical profile is https://ninadnaik.me.`,
    "",
  ];

  for (const post of posts) {
    const parsed = readPost(post.slug);
    lines.push(`## ${post.title}`, "");
    lines.push(`- URL: ${postUrl(post.slug)}`);
    if (post.date) lines.push(`- Date: ${post.date}`);
    if (post.subtitle) lines.push(`- Summary: ${post.subtitle}`);
    lines.push("");
    lines.push(parsed.content.trim());
    lines.push("");
  }

  return lines.join("\n");
}
