import { DISCOVERY_LINK, POLICY, SITE } from "../../../lib/site";

const catalog = {
  specVersion: "1.0",
  host: {
    displayName: "Ninad Naik",
    identifier: `${SITE}/`,
  },
  entries: [
    {
      identifier: "urn:air:blog.ninadnaik.me:writing:index",
      displayName: "Ninad Naik essays index",
      type: "text/plain",
      url: `${SITE}/llms.txt`,
      description:
        "Index of essays and notes on learning, books, and technology.",
      representativeQueries: [
        "What does Ninad Naik write about?",
        "Where are Ninad Naik's essays?",
      ],
    },
    {
      identifier: "urn:air:blog.ninadnaik.me:writing:full",
      displayName: "Ninad Naik essays, full text",
      type: "text/plain",
      url: `${SITE}/llms-full.txt`,
      description: "Full text of the essays published on this blog.",
      representativeQueries: [
        "Read Ninad Naik's essay on social media.",
        "Summarize Ninad Naik's writing.",
      ],
    },
  ],
};

export function GET() {
  return new Response(JSON.stringify(catalog), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
      "Content-Signal": POLICY,
      "Content-Type": "application/json; charset=utf-8",
      Link: DISCOVERY_LINK,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
