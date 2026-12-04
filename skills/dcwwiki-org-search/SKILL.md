# Deoband Community Wikimedia (en)

Deoband Community Wikimedia (en)

- **Category:** search
- **Website:** https://dcwwiki.org
- **API:** https://dcwwiki.org
- **robots.txt:** 9 rules apply, crawl delay 10s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Deoband Community Wikimedia (en)

`search.dcwwiki_search_search.search` · `GET /api.php` · passed 3/3 live tests, ~1335 ms

Deoband Community Wikimedia (en)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0|3000|3002) | `"0|3000|3002"` |

Example:

```json
{
  "action": "search.dcwwiki_search_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0|3000|3002"
  }
}
```

## Site map

Crawled 3 page(s) on https://dcwwiki.org.
Forms found: 3 (3 search).
OpenSearch: https://dcwwiki.org/rest.php/v1/search

