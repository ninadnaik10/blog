import { execSync } from "child_process";

import getPostMetaData from "../components/getPostMetaData";
import { SITE } from "../lib/site";

function gitLastmod(file) {
  try {
    const stamp = execSync(`git log -1 --format=%cI -- ${file}`, {
      encoding: "utf8",
    }).trim();
    return stamp || undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap() {
  const posts = getPostMetaData();
  const home = gitLastmod("app/page.js");
  const privacy = gitLastmod("app/privacy-policy/page.js");

  return [
    {
      url: SITE,
      ...(home ? { lastModified: home } : {}),
    },
    ...posts.map((post) => {
      // These essays were committed together, so git lastmod is identical on
      // every post and search engines ignore that as noise. The frontmatter
      // date is the real publication date.
      return {
        url: `${SITE}/blog/${post.slug}`,
        ...(post.date ? { lastModified: post.date } : {}),
      };
    }),
    {
      url: `${SITE}/privacy-policy`,
      ...(privacy ? { lastModified: privacy } : {}),
    },
  ];
}
