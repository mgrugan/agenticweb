# STW Thesaurus for Economics (ZBW)

Search the standard thesaurus for economics for subject terms in English or German.

- **Category:** text
- **Website:** https://zbw.eu/stw/
- **API:** https://zbw.eu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search economics terms

`text.ref_zbw_stw_thesauru_thesaurus.search` · `GET /beta/skosmos/rest/v1/stw/search` · passed 3/3 live tests, ~1529 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"inflation"` |
| `lang` | yes | string | `"en"` |
| `maxhits` | yes | integer | `3` |

Example:

```json
{
  "action": "text.ref_zbw_stw_thesauru_thesaurus.search",
  "inputs": {
    "query": "inflation",
    "lang": "en",
    "maxhits": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://zbw.eu.
Forms found: 1 (0 search).

