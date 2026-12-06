# JetBrains Plugin Marketplace

Research plugins for JetBrains developer tools (IntelliJ, PyCharm and others): search by keyword and see downloads, ratings and vendors.

- **Category:** developer
- **Website:** https://plugins.jetbrains.com/docs/marketplace/api-reference.html
- **API:** https://plugins.jetbrains.com
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search plugins with download counts and ratings

`developer.jetbrains_marketplac_plugins.search` · `GET /api/searchPlugins` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"python"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "developer.jetbrains_marketplac_plugins.search",
  "inputs": {
    "search": "python"
  }
}
```

### One plugin: downloads, vendor, description, tags

`developer.jetbrains_marketplac_plugins.get` · `GET /api/plugins/{id}` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `631` |

Example:

```json
{
  "action": "developer.jetbrains_marketplac_plugins.get",
  "inputs": {
    "id": 631
  }
}
```

## Site map

Crawled 3 page(s) on https://plugins.jetbrains.com.

