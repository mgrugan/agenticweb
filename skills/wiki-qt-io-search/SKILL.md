# Qt Wiki (en)

Qt Wiki (en)

- **Category:** search
- **Website:** https://wiki.qt.io
- **API:** https://wiki.qt.io
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Qt Wiki (en)

`search.wiki_qt_search_search.search` · `GET /api.php` · passed 3/3 live tests, ~582 ms

Qt Wiki (en)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0) | `"0"` |

Example:

```json
{
  "action": "search.wiki_qt_search_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0"
  }
}
```

## Site map

Crawled 3 page(s) on https://wiki.qt.io.
Forms found: 3 (3 search).
OpenSearch: https://wiki.qt.io/rest.php/v1/search

