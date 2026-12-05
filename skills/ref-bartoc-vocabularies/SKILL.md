# BARTOC Vocabulary Registry

Search the registry of classifications, thesauri and code lists to find a vocabulary for a subject.

- **Category:** data
- **Website:** https://bartoc.org/api
- **API:** https://bartoc.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search vocabularies

`data.ref_bartoc_vocabular_classifications.search` · `GET /api/voc` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"statistics"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "data.ref_bartoc_vocabular_classifications.search",
  "inputs": {
    "search": "statistics",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://bartoc.org.

