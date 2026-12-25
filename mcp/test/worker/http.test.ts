import { describe, expect, it } from "vitest";
import { content } from "../../src/generated/content.ts";
import { connect, request } from "./helpers.ts";

const env = { WORKFLOW_TOKEN: "test-token" };

function initialize(headers: Record<string, string> = {}): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", ...headers },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } },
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

describe("/mcp protocol", () => {
  it("accepts clients that use the 2025 initialize handshake", async () => {
    const response = await request("/mcp", initialize());
    expect(response.status).toBe(200);
    expect(await response.text()).toContain('"protocolVersion":"2025-06-18"');
  });
});

describe("/mcp without WORKFLOW_TOKEN", () => {
  it.each([
    ["unset", {}],
    ["empty", { WORKFLOW_TOKEN: "" }],
  ])("allows public access when the token is %s", async (_case, publicEnv) => {
    const client = await connect({ env: publicEnv });
    expect((await client.listTools()).tools).toHaveLength(7);
    await client.close();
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

  it("accepts the right token", async () => {
    const client = await connect({ env, token: env.WORKFLOW_TOKEN });
    expect((await client.listTools()).tools).toHaveLength(7);
    await client.close();
  });
});
