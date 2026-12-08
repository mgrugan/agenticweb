# Bundlephobia

How much an npm package adds to a web app: minified and gzipped size, number of dependencies and whether it can be tree-shaken.

- **Category:** developer
- **Website:** https://bundlephobia.com/
- **API:** https://bundlephobia.com
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the bundle size and dependency count of an npm package

`developer.bundlephobia_packages.get` · `GET /api/size` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"react@18.2.0"` |

Example:

```json
{
  "action": "developer.bundlephobia_packages.get",
  "inputs": {
    "package": "react@18.2.0"
  }
}
```

## Site map

Crawled 3 page(s) on https://bundlephobia.com.
Forms found: 2 (0 search).
OpenSearch: https://bundlephobia.com/open-search-description.xml

