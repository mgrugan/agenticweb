# OpenOrgs

- **Category:** search
- **Website:** https://openorgs.openaire.eu
- **API:** https://openorgs.openaire.eu
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search OpenOrgs

`search.openorgs_openaire_eu_search.search` · `GET /index.php` · passed 3/3 live tests, ~415 ms

Search suggestions from OpenOrgs (from the site's OpenSearch description).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"music"` |
| `option` | yes | string (com_finder) | `"com_finder"` |
| `task` | yes | string (suggestions.opensearchsuggest) | `"suggestions.opensearchsuggest"` |
| `format` | yes | string (json) | `"json"` |
| `Itemid` | yes | string (167) | `"167"` |

Example:

```json
{
  "action": "search.openorgs_openaire_eu_search.search",
  "inputs": {
    "q": "music",
    "option": "com_finder",
    "task": "suggestions.opensearchsuggest",
    "format": "json",
    "Itemid": "167"
  }
}
```

## Site map

Crawled 3 page(s) on https://openorgs.openaire.eu.
Forms found: 3 (3 search).
OpenSearch: https://openorgs.openaire.eu/index.php?option=com_finder&view=search&format=opensearch&Itemid=167

