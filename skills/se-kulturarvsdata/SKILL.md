# K-samsok (Swedish cultural heritage)

Search millions of objects, photographs and historic sites from Swedish museums and heritage bodies.

- **Category:** media
- **Website:** https://www.raa.se/hitta-information/k-samsok/
- **API:** https://kulturarvsdata.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search heritage objects

`media.se_kulturarvsdata_heritage.search` · `GET /ksamsok/api` · passed 3/3 live tests, ~424 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `method` | yes | string | `"search"` |
| `query` | yes | string | `"text=yxa"` |
| `hitsPerPage` | yes | integer | `5` |
| `startRecord` | no | integer |  |

Example:

```json
{
  "action": "media.se_kulturarvsdata_heritage.search",
  "inputs": {
    "method": "search",
    "query": "text=yxa",
    "hitsPerPage": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.raa.se.
Forms found: 6 (6 search).

