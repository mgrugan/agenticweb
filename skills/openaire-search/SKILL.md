# OpenAIRE Research Graph Search

Search European and global research datasets and publications with their DOIs, authors and funders.

- **Category:** science
- **Website:** https://graph.openaire.eu/docs/apis/search-api/
- **API:** https://api.openaire.eu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search research datasets

`science.openaire_search_catalogue.search` · `GET /search/datasets` · passed 3/3 live tests, ~2823 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keywords` | yes | string | `"census"` |
| `format` | yes | string | `"json"` |
| `size` | yes | integer | `3` |

Example:

```json
{
  "action": "science.openaire_search_catalogue.search",
  "inputs": {
    "keywords": "census",
    "format": "json",
    "size": 3
  }
}
```

### Search research publications

`science.openaire_search_catalogue2.search` · `GET /search/publications` · passed 3/3 live tests, ~5248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keywords` | yes | string | `"survey weighting"` |
| `format` | yes | string | `"json"` |
| `size` | yes | integer | `3` |

Example:

```json
{
  "action": "science.openaire_search_catalogue2.search",
  "inputs": {
    "keywords": "survey weighting",
    "format": "json",
    "size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://graph.openaire.eu.

