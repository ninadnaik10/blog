import { buildLlmsFull } from "../../lib/llms";
import { DISCOVERY_LINK, POLICY } from "../../lib/site";

export function GET(request) {
  const negotiate = request.headers.get("x-markdown-negotiate") === "1";
  const headers = {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Content-Signal": POLICY,
    "Content-Type": negotiate
      ? "text/markdown; charset=utf-8"
      : "text/plain; charset=utf-8",
    Link: DISCOVERY_LINK,
    Vary: "Accept",
    "X-Content-Type-Options": "nosniff",
  };
  if (negotiate) headers["Content-Location"] = "/llms-full.txt";
  return new Response(buildLlmsFull(), { headers });
}

export function HEAD(request) {
  const response = GET(request);
  return new Response(null, { headers: response.headers, status: response.status });
}
