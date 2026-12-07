import { DISCOVERY_LINK, POLICY, SITE } from "../../../lib/site";

const document = {
  name: "Ninad Naik",
  description:
    "Public writing resources. No callable A2A or MCP agents are advertised.",
  agents: [],
  resources: {
    profile: `${SITE}/llms.txt`,
    fullProfile: `${SITE}/llms-full.txt`,
    website: `${SITE}/`,
    catalog: `${SITE}/.well-known/ai-catalog.json`,
  },
};

function respond(request) {
  return new Response(request.method === "HEAD" ? null : JSON.stringify(document), {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Content-Signal": POLICY,
      "Content-Type": "application/json; charset=utf-8",
      Link: DISCOVERY_LINK,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function GET(request) {
  return respond(request);
}

export function HEAD(request) {
  return respond(request);
}
