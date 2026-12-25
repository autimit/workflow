import { describe, expect, it } from "vitest";
import { content } from "../../src/generated/content.ts";
import { connect, PROTOCOLS, request } from "./helpers.ts";

const env = { WORKFLOW_TOKEN: "test-token" };

function initialize(headers: Record<string, string> = {}): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", ...headers },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } },
    }),
  };
}

describe("GET /health", () => {
  const expected = {
    status: "ok",
    counts: {
      skills: content.skills.length,
      rules: content.rules.length,
      templates: content.templates.length,
    },
  };

  it("returns the status and content counts", async () => {
    const response = await request("/health");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(expected);
    expect(Math.min(...Object.values(expected.counts))).toBeGreaterThan(0);
  });

  it("stays public when WORKFLOW_TOKEN is set", async () => {
    expect((await request("/health", {}, env)).status).toBe(200);
  });

  it("rejects other methods", async () => {
    const response = await request("/health", { method: "POST" });
    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("GET");
  });
});

it("returns 404 for unknown paths", async () => {
  expect((await request("/unknown")).status).toBe(404);
});

describe("/mcp Origin validation", () => {
  it.each(["https://evil.example", "http://localhost.evil.example", "null"])("returns 403 for %s", async (origin) => {
    expect((await request("/mcp", initialize({ Origin: origin }))).status).toBe(403);
  });

  it("returns 403 even with the right token", async () => {
    const headers = { Origin: "https://evil.example", Authorization: `Bearer ${env.WORKFLOW_TOKEN}` };
    expect((await request("/mcp", initialize(headers), env)).status).toBe(403);
  });

  it("allows local browser tools", async () => {
    expect((await request("/mcp", initialize({ Origin: "http://localhost:6274" }))).status).toBe(200);
  });
});

describe.each(PROTOCOLS)("/mcp access over MCP %s", (protocol) => {
  it("is public when WORKFLOW_TOKEN is unset", async () => {
    const client = await connect(protocol);
    expect((await client.listTools()).tools).toHaveLength(7);
    await client.close();
  });

  it("accepts the right token", async () => {
    const client = await connect(protocol, { env, token: env.WORKFLOW_TOKEN });
    expect((await client.listTools()).tools).toHaveLength(7);
    await client.close();
  });

  it.each([
    ["a missing token", { env }],
    ["a wrong token", { env, token: "wrong-token" }],
    ["any token when WORKFLOW_TOKEN is empty", { env: { WORKFLOW_TOKEN: "" }, token: "test-token" }],
  ])("returns 401 for %s", async (_case, options) => {
    await expect(connect(protocol, options)).rejects.toMatchObject({ status: 401 });
  });
});

describe("/mcp with WORKFLOW_TOKEN", () => {
  it.each([
    ["no header", {}],
    ["a wrong token", { Authorization: "Bearer wrong-token" }],
    ["a wrong token of the same length", { Authorization: "Bearer test-tokem" }],
    ["a prefix of the token", { Authorization: "Bearer test" }],
    ["an empty token", { Authorization: "Bearer " }],
    ["another scheme", { Authorization: "Basic test-token" }],
    ["a token without a scheme", { Authorization: "test-token" }],
  ])("returns 401 for %s", async (_case, headers) => {
    const response = await request("/mcp", initialize(headers), env);
    expect(response.status).toBe(401);
    expect(response.headers.get("WWW-Authenticate")).toBe("Bearer");
    expect(await response.json()).toEqual({ error: "Unauthorized" });
  });

  it.each([
    ["no header", {}],
    ["an empty token", { Authorization: "Bearer " }],
    ["any token", { Authorization: "Bearer test-token" }],
  ])("fails closed for %s when the configured token is empty", async (_case, headers) => {
    expect((await request("/mcp", initialize(headers), { WORKFLOW_TOKEN: "" })).status).toBe(401);
  });
});
