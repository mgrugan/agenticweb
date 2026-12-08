# Render AI Discovery

Machine-readable discovery endpoints for Render documentation and AI-facing platform metadata.

- **Category:** web
- **Website:** https://render.com
- **API:** https://render.com
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Fetch Render MCP discovery metadata

`web.render_mcp.get` · `GET /.well-known/mcp.json` · passed 3/3 live tests, ~130 ms

Returns discovery metadata for the hosted Render MCP server, including structured authentication details and where to find its server card.

Example:

```json
{
  "action": "web.render_mcp.get",
  "inputs": {}
}
```

### Fetch the Render MCP Server Card

`web.render_server_card.get` · `GET /.well-known/mcp/server-card.json` · passed 3/3 live tests, ~298 ms

Returns the MCP Server Card for the hosted Render MCP server, including authentication requirements.

Example:

```json
{
  "action": "web.render_server_card.get",
  "inputs": {}
}
```

### Fetch Render WebMCP manifest

`web.render_webmcp.get` · `GET /.well-known/webmcp.json` · passed 3/3 live tests, ~125 ms

Example:

```json
{
  "action": "web.render_webmcp.get",
  "inputs": {}
}
```

### Fetch the Render agent directory

`web.render_agents.get` · `GET /.well-known/agents.json` · passed 3/3 live tests, ~161 ms

Example:

```json
{
  "action": "web.render_agents.get",
  "inputs": {}
}
```

### Fetch the Render Agent Skills discovery index

`web.render_index.get` · `GET /.well-known/agent-skills/index.json` · passed 3/3 live tests, ~263 ms

Example:

```json
{
  "action": "web.render_index.get",
  "inputs": {}
}
```

### Fetch the Render API catalog

`web.render_api_catalog.get` · `GET /.well-known/api-catalog` · passed 3/3 live tests, ~127 ms

Example:

```json
{
  "action": "web.render_api_catalog.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://render.com.
Publishes llms.txt.

## Not used

- `/api/status`: housekeeping endpoint (health/version), not useful to people
- `/docs/{slug}.md`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/llms.txt`: failed live test: not JSON
- `/llms-full.txt`: failed live test: response exceeds 1000000 bytes
- `/blog.md`: failed live test: not JSON
- `/articles.md`: failed live test: not JSON

