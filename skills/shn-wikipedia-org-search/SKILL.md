# ဝီႇၶီႇၽီးတီးယႃး (shn)

ဝီႇၶီႇၽီးတီးယႃး (shn)

- **Category:** search
- **Website:** https://shn.wikipedia.org
- **API:** https://shn.wikipedia.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search ဝီႇၶီႇၽီးတီးယႃး (shn)

`search.shn_wikipedia_search_search.search` · `GET /w/api.php` · passed 3/3 live tests, ~41 ms

ဝီႇၶီႇၽီးတီးယႃး (shn)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0) | `"0"` |

Example:

```json
{
  "action": "search.shn_wikipedia_search_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0"
  }
}
```

## Site map

Crawled 3 page(s) on https://shn.wikipedia.org.
Forms found: 4 (4 search).
OpenSearch: https://shn.wikipedia.org/w/rest.php/v1/search

