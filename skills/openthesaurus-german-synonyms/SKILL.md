# OpenThesaurus German Synonyms

Find German synonyms and similar words, grouped by meaning, for German lessons and writing help.

- **Category:** text
- **Website:** https://www.openthesaurus.de/about/api
- **API:** https://www.openthesaurus.de
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find synonyms of a German word

`text.openthesaurus_german_german.search` · `GET /synonyme/search` · passed 3/3 live tests, ~241 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"lernen"` |
| `format` | yes | string | `"application/json"` |
| `similar` | no | boolean |  |

Example:

```json
{
  "action": "text.openthesaurus_german_german.search",
  "inputs": {
    "q": "lernen",
    "format": "application/json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.openthesaurus.de.
Forms found: 2 (2 search).
OpenSearch: https://www.openthesaurus.de/openSearch

