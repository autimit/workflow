import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import worker, { type Env } from "../../src/index.ts";

/** The last handshake-based revision and the first stateless one. */
export const PROTOCOLS = ["2025-11-25", "2026-07-28"] as const;
export type Protocol = (typeof PROTOCOLS)[number];

const ORIGIN = "https://workflow.example.com";

export function request(path: string, init: RequestInit = {}, env: Env = {}): Promise<Response> {
  const url = new URL(path, ORIGIN);
  return worker.fetch(new Request(url, init as RequestInit<IncomingRequestCfProperties>), env);
}

export async function connect(protocol: Protocol, { env, token }: { env?: Env; token?: string } = {}): Promise<Client> {
  const client = new Client(
    { name: "test-client", version: "1.0.0" },
    { versionNegotiation: { mode: protocol === "2026-07-28" ? { pin: protocol } : "legacy" } },
  );
  const transport = new StreamableHTTPClientTransport(new URL("/mcp", ORIGIN), {
    fetch: (url, init) => request(new URL(url).pathname, init, env),
    requestInit: token ? { headers: { Authorization: `Bearer ${token}` } } : {},
  });
  await client.connect(transport);
  return client;
}
