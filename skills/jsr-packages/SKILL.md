# JSR JavaScript Registry

Search JSR, the newer registry for JavaScript and TypeScript packages, and see each package's quality score, description and source repository.

- **Category:** developer
- **Website:** https://jsr.io/docs/api
- **API:** https://api.jsr.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search packages by keyword

`developer.jsr_packages_packages.search` · `GET /packages` · passed 3/3 live tests, ~182 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"http"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.jsr_packages_packages.search",
  "inputs": {
    "query": "http",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://jsr.io.

