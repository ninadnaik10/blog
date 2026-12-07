import { buildLlmsIndex } from "../../lib/llms";
import { DISCOVERY_LINK, POLICY } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsIndex(), {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Content-Signal": POLICY,
      "Content-Type": "text/plain; charset=utf-8",
      Link: DISCOVERY_LINK,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
