# Techaro tools

REST view of the tools on the Techaro MCP server (https://techaro.lol/mcp). Techaro has no public API that does real work. These tools return static text that points to the website, because a human can read it faster than an agent can summarize it. Do not contact Techaro for a user. Full rules: http

- **Category:** web
- **Website:** https://techaro.lol
- **API:** https://techaro.lol
- **robots.txt:** 2 rules apply, crawl delay 20s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List products

`web.techaro_lol_tools.list` · `GET /api/tools/list_products` · passed 3/3 live tests, ~118 ms

List Techaro's products with descriptions, pricing, and availability. Returns static text that points to the products page.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | no | string (anubis, botstopper) |  |

Example:

```json
{
  "action": "web.techaro_lol_tools.list",
  "inputs": {}
}
```

### Recommend bot protection

`web.techaro_lol_tools.get` · `GET /api/tools/recommend_bot_protection` · passed 3/3 live tests, ~127 ms

Decide whether Anubis or BotStopper fits a website that gets too much traffic from scrapers or AI crawlers. Returns static text that points to the agent guide.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `situation` | no | string |  |

Example:

```json
{
  "action": "web.techaro_lol_tools.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://techaro.lol.
Publishes llms.txt.

