# Bulbapedia (en)

Bulbapedia (en)

- **Category:** search
- **Website:** https://bulbapedia.bulbagarden.net
- **API:** https://bulbapedia.bulbagarden.net
- **robots.txt:** 10 rules apply, crawl delay 5s
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Bulbapedia (en)

`search.bulbapedia_bulbagard_search.search` · `GET /w/api.php` · passed 3/3 live tests, ~912 ms

Bulbapedia (en)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0) | `"0"` |

Example:

```json
{
  "action": "search.bulbapedia_bulbagard_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0"
  }
}
```

## Site map

Crawled 3 page(s) on https://bulbapedia.bulbagarden.net.
Forms found: 3 (3 search).
OpenSearch: https://bulbapedia.bulbagarden.net/w/rest.php/v1/search

