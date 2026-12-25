import { createMcpHandler, localhostAllowedOrigins, originValidationResponse } from "@modelcontextprotocol/server";
import { hasValidBearerToken } from "./auth.ts";
import { content } from "./generated/content.ts";
import { createServer } from "./server.ts";

export interface Env {
  /** Optional secret. When set, /mcp requires it as a bearer token. An empty value rejects every request. */
  WORKFLOW_TOKEN?: string;
}

const mcp = createMcpHandler(createServer, {
  onerror: (error) => console.error(JSON.stringify({ message: "MCP request failed", error: error.message })),
});

export default {
  async fetch(request, env) {
    switch (new URL(request.url).pathname) {
      case "/health":
        return handleHealth(request);
      case "/mcp":
        return handleMcp(request, env);
      default:
        return Response.json({ error: "Not found" }, { status: 404 });
    }
  },
} satisfies ExportedHandler<Env>;

async function handleMcp(request: Request, env: Env): Promise<Response> {
  // Clients that are not browsers send no Origin header and always pass.
  const rejected = originValidationResponse(request, localhostAllowedOrigins());
  if (rejected) {
    return rejected;
  }
  if (env.WORKFLOW_TOKEN !== undefined && !(await hasValidBearerToken(request, env.WORKFLOW_TOKEN))) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: { "WWW-Authenticate": "Bearer" } });
  }
  return mcp.fetch(request);
}

function handleHealth(request: Request): Response {
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "GET" } });
  }
  const { skills, rules, templates } = content;
  return Response.json({
    status: "ok",
    counts: { skills: skills.length, rules: rules.length, templates: templates.length },
  });
}
