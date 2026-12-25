import { join } from "node:path";
import { expect, it } from "vitest";
import { unstable_readConfig as readConfig } from "wrangler";
import wranglerPackage from "wrangler/package.json" with { type: "json" };
import mcpPackage from "../../package.json" with { type: "json" };

it("keeps preview URLs off and names no Cloudflare account", () => {
  const config = readConfig({ config: join(import.meta.dirname, "../../wrangler.jsonc") });
  expect(config.preview_urls).toBe(false);
  expect(config.account_id).toBeUndefined();
});

it("requires the Node.js version that Wrangler needs", () => {
  expect(mcpPackage.engines.node.replace(/\s/g, "")).toBe(`>=${wranglerPackage.engines.node.match(/\d+\.\d+/)?.[0]}`);
});
