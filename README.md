# autimit/workflow

Open-source engineering workflow maintained by Autimit: agent skills, engineering rules, and Markdown templates for keeping codebases and pull requests clean. Use the files directly, or connect your agent to them through the remote MCP server.

## Skills

| Skill | When to run | What it produces |
| --- | --- | --- |
| [deslop](skills/deslop/SKILL.md) | Before opening a pull request, on the diff of the current branch against its base branch | A cleaned branch diff with behavior unchanged, plus a short report of what was removed, what was kept, and which checks ran |
| [audit-repo](skills/audit-repo/SKILL.md) | For a periodic or one-off read-only review of a whole codebase | A ranked report of bugs and removable clutter, plus a plan of small pull requests |
| [commit](skills/commit/SKILL.md) | When work is ready to commit, to run quality checks and write a focused Conventional Commit | A verified commit with only the intended files staged, a clear why-focused message, and reported check results |

## Rules

| Rule | What it covers |
| --- | --- |
| [git-and-prs](rules/git-and-prs.md) | Focused branches, Conventional Commits, small pull requests, and verification before opening them |
| [code-review](rules/code-review.md) | Reviewing for correctness, edge cases, security, and maintainability, without style nitpicks |
| [security-hygiene](rules/security-hygiene.md) | Secrets, untrusted input, least privilege, constant-time comparison, and dependencies |

## Templates

| Template | When to use |
| --- | --- |
| [pull-request](templates/pull-request.md) | Describing a change, how it was verified, and its risk |
| [rfc](templates/rfc.md) | Proposing a design and recording the decision |
| [bug-report](templates/bug-report.md) | Reporting a bug that someone else can reproduce |

## Installation

Skills CLI:

```bash
npx skills add autimit/workflow
```

Manual install: copy the desired folder(s) from `skills/` into your agent's skills directory, for example `.cursor/skills/`, `.claude/skills/`, or `~/.agents/skills/`.

Rules and templates are plain Markdown. Copy them into your repository, or read them through the MCP server.

## Remote MCP server

[`mcp/`](mcp) is a Cloudflare Worker that serves the skills, rules, and templates over Streamable HTTP. The content is bundled at build time, so the Worker reads no files and calls no external API at runtime. Deploy it to your own Cloudflare account.

| Endpoint | Purpose |
| --- | --- |
| `/mcp` | MCP endpoint (Streamable HTTP, stateless) |
| `GET /health` | Returns `{ "status": "ok", "counts": { "skills", "rules", "templates" } }`. Always public |

### Tools

All tools are read-only.

| Tool | Returns |
| --- | --- |
| `list_skills` | Name, description, and reference files of each skill |
| `get_skill(name, file?)` | `SKILL.md`, or the named reference file from that skill |
| `list_rules` | Name and title of each rule |
| `get_rule(name)` | The rule as Markdown |
| `list_templates` | Name and title of each template |
| `get_template(name)` | The template as Markdown |
| `search_workflow(query, kind?)` | Files that contain every word of the query, ignoring case, with short snippets. `kind` is `skills`, `rules`, or `templates` |

Requests with a browser `Origin` header are accepted only from localhost. Other origins receive `403`. Desktop and command-line clients normally send no `Origin` header, so this does not affect them.

### Local development

Requires Node.js 22.19 or later.

```bash
cd mcp
npm ci
npm run dev
```

The server runs at `http://localhost:8787/mcp` and reloads when skills, rules, or templates change.

| Script | What it does |
| --- | --- |
| `npm run generate` | Rebuilds `src/generated/content.ts` from the repository content |
| `npm run typecheck` | Generates, then type-checks the Worker, scripts, and tests |
| `npm test` | Generates, then runs the generator tests in Node.js and the server tests in the Workers runtime |
| `npm run build` | Bundles the Worker into `dist/` with a dry run. Nothing is deployed |
| `npm run check` | Runs typecheck, tests, and build |

The generated file is not committed. Every script, including the deploy, rebuilds it first.

### Deploy your own

```bash
cd mcp
npm ci
npx wrangler login
npx wrangler deploy
```

Wrangler prints the URL of your Worker. Your MCP endpoint is that URL followed by `/mcp`. To use another Worker name, change `name` in [`mcp/wrangler.jsonc`](mcp/wrangler.jsonc).

### Optional authentication

Without `WORKFLOW_TOKEN`, anyone with the URL can read the content. To require a token, generate a long random value and store it as a secret:

```bash
npx wrangler secret put WORKFLOW_TOKEN
```

Requests to `/mcp` must then send `Authorization: Bearer <token>`, or they receive `401`. An empty `WORKFLOW_TOKEN` rejects every request. To return to public access, run `npx wrangler secret delete WORKFLOW_TOKEN`.

For local development, put `WORKFLOW_TOKEN=<token>` in `mcp/.dev.vars`, which Git ignores.

### Connect a client

Replace the URL with your own. If the server has no token, leave out the authorization setting. Otherwise, set `WORKFLOW_TOKEN` in your environment first.

Cursor, in `~/.cursor/mcp.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "autimit-workflow": {
      "url": "https://autimit-workflow-mcp.<your-subdomain>.workers.dev/mcp",
      "headers": {
        "Authorization": "Bearer ${env:WORKFLOW_TOKEN}"
      }
    }
  }
}
```

Claude Code:

```bash
claude mcp add --transport http autimit-workflow \
  "https://autimit-workflow-mcp.<your-subdomain>.workers.dev/mcp" \
  --header 'Authorization: Bearer ${WORKFLOW_TOKEN}'
```

Keep the single quotes. They make Claude Code store the variable reference in its configuration instead of the token itself.

Codex, in `~/.codex/config.toml`:

```toml
[mcp_servers.autimit-workflow]
url = "https://autimit-workflow-mcp.<your-subdomain>.workers.dev/mcp"
bearer_token_env_var = "WORKFLOW_TOKEN"
```

## Repository layout

```
skills/                  Agent skills, one folder each
  deslop/
    SKILL.md
    slop-catalog.md
  audit-repo/
    SKILL.md
    refute-checklist.md
  commit/
    SKILL.md
rules/                   Engineering rules
  git-and-prs.md
  code-review.md
  security-hygiene.md
templates/               Markdown templates
  pull-request.md
  rfc.md
  bug-report.md
mcp/                     Remote MCP server (Cloudflare Worker)
  scripts/               Build-time content generator
  src/                   Worker source
  test/                  Generator and server tests
  wrangler.jsonc
README.md
CONTRIBUTING.md
LICENSE
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
