import fs from "fs";
import Markdown from "markdown-to-jsx";
import matter from "gray-matter";
import getPostMetaData from "@/components/getPostMetaData";
import BlogHead from "@/components/BlogHead";
import { format } from "date-fns";
import { PERSON_ID, SITE, fitDescription, fitTitle } from "@/lib/site";

const getPostContent = (slug) => {
  const content = fs.readFileSync(`posts/${slug}.md`, "utf8");
  return matter(content);
};

export const generateStaticParams = async () => {
  return getPostMetaData().map((post) => ({
    slug: post.slug,
  }));
};

export async function generateMetadata({ params }) {
  const post = getPostContent(params.slug);
  const title = fitTitle(post.data.title);
  const description = fitDescription(post.data.subtitle, post.content);
  const url = `${SITE}/blog/${params.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: [
        {
          url: "/blog_logo.png",
          width: 2880,
          height: 1670,
          alt: post.data.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/blog_logo.png"],
    },
  };
}

export default function BlogPage({ params }) {
  const postContent = getPostContent(params.slug);
  const url = `${SITE}/blog/${params.slug}`;
  const description = fitDescription(
    postContent.data.subtitle,
    postContent.content,
  );
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: postContent.data.title,
        description,
        datePublished: postContent.data.date,
        url,
        mainEntityOfPage: url,
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": `${SITE}/#blog` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Essays",
            item: `${SITE}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: postContent.data.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <div className="post-body">
      <div className="post-inner">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BlogHead
          title={postContent.data.title}
          dateText={
            postContent.data.date
              ? `Posted on ${format(Date.parse(postContent.data.date), "LLLL d, yyyy")}`
              : ""
          }
        />
        {postContent.data.subtitle ? (
          <p className="blog-info">{postContent.data.subtitle}</p>
        ) : null}
        <Markdown>{postContent.content}</Markdown>
      </div>
    </div>
  );
}
