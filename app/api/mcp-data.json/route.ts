import { BUSINESS, HOME_FAQ, PROCESS, SERVICES_LIST, sitePages } from "@/lib/agentData";

export const dynamic = "force-static";

/** Data file read by the PHP MCP server (public/api/mcp.php). */
export function GET() {
  return Response.json({ business: BUSINESS, services: SERVICES_LIST, process: PROCESS, faq: HOME_FAQ, pages: sitePages() });
}
