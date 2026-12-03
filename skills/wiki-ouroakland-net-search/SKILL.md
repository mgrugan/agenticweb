# OaklandWiki (en)

OaklandWiki (en)

- **Category:** search
- **Website:** https://wiki.ouroakland.net
- **API:** https://wiki.ouroakland.net
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search OaklandWiki (en)

`search.wiki_ouroakland_sear_search.search` · `GET /w/api.php` · passed 3/3 live tests, ~631 ms

OaklandWiki (en)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0) | `"0"` |

Example:

```json
{
  "action": "search.wiki_ouroakland_sear_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0"
  }
}
```

## Site map

Crawled 3 page(s) on https://wiki.ouroakland.net.
Forms found: 3 (3 search).
OpenSearch: https://wiki.ouroakland.net/w/rest.php/v1/search

