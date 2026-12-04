# Open VSX Extension Registry

Research code editor extensions (for VS Code compatible editors): search by keyword and see download counts, ratings and publishers.

- **Category:** developer
- **Website:** https://open-vsx.org/swagger-ui/index.html
- **API:** https://open-vsx.org
- **robots.txt:** 1 rules apply, crawl delay 2s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search extensions with download counts and ratings

`developer.open_vsx_extensions_extensions.search` · `GET /api/-/search` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"python"` |
| `size` | no | integer |  |
| `sortBy` | no | string |  |

Example:

```json
{
  "action": "developer.open_vsx_extensions_extensions.search",
  "inputs": {
    "query": "python"
  }
}
```

### One extension: downloads, rating, version, description

`developer.open_vsx_extensions_extensions.get` · `GET /api/{namespace}/{extension}` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `namespace` | yes | string | `"redhat"` |
| `extension` | yes | string | `"java"` |

Example:

```json
{
  "action": "developer.open_vsx_extensions_extensions.get",
  "inputs": {
    "namespace": "redhat",
    "extension": "java"
  }
}
```

## Site map

Crawled 1 page(s) on https://open-vsx.org.

