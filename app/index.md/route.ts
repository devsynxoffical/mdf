import { homeMarkdown } from "@/lib/agentData";

export const dynamic = "force-static";

/** Markdown homepage (out/index.md). .htaccess serves it for Accept: text/markdown on "/". */
export function GET() {
  return new Response(homeMarkdown(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
