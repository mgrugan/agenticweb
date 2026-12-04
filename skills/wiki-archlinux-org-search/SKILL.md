# ArchWiki (en)

ArchWiki (en)

- **Category:** search
- **Website:** https://wiki.archlinux.org
- **API:** https://wiki.archlinux.org
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search ArchWiki (en)

`search.wiki_archlinux_searc_search.search` · `GET /api.php` · passed 3/3 live tests, ~553 ms

ArchWiki (en)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"music"` |
| `action` | yes | string (opensearch) | `"opensearch"` |
| `namespace` | yes | string (0|3000) | `"0|3000"` |

Example:

```json
{
  "action": "search.wiki_archlinux_searc_search.search",
  "inputs": {
    "search": "music",
    "action": "opensearch",
    "namespace": "0|3000"
  }
}
```

## Site map

Crawled 3 page(s) on https://wiki.archlinux.org.
Forms found: 6 (6 search).
OpenSearch: https://wiki.archlinux.org/rest.php/v1/search

