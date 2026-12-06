# Arch Packages

Search the Arch Linux package repositories by keyword in package names and descriptions.

- **Category:** search
- **Website:** https://archlinux.org
- **API:** https://archlinux.org
- **robots.txt:** 3 rules apply, crawl delay 2s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Arch Packages

`search.archlinux_search_search.search` · `GET /opensearch/packages/suggest` · passed 3/3 live tests, ~404 ms

Search the Arch Linux package repositories by keyword in package names and descriptions.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"music"` |

Example:

```json
{
  "action": "search.archlinux_search_search.search",
  "inputs": {
    "q": "music"
  }
}
```

## Site map

Crawled 3 page(s) on https://archlinux.org.
Forms found: 3 (2 search).
OpenSearch: https://archlinux.org/opensearch/packages/

