# Lilo.org

Search with Lilo

- **Category:** search
- **Website:** https://search.lilo.org
- **API:** https://api.lilo.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Lilo.org

`search.search_lilo_search_search.search` · `GET /api/suggest/` · passed 3/3 live tests, ~694 ms

Search with Lilo

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"music"` |
| `client` | yes | string (opensearch) | `"opensearch"` |
| `site` | yes | string (lilo) | `"lilo"` |

Example:

```json
{
  "action": "search.search_lilo_search_search.search",
  "inputs": {
    "q": "music",
    "client": "opensearch",
    "site": "lilo"
  }
}
```

## Site map

Crawled 1 page(s) on https://search.lilo.org.
OpenSearch: https://search.lilo.org/opensearch.xml

