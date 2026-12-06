# Kosovo Agency of Statistics ASKdata (PxWeb)

Browse and search statistics tables from the Kosovo Agency of Statistics.

- **Category:** data
- **Website:** https://askdata.rks-gov.net/pxweb/en/ASKdata/
- **API:** https://askdata.rks-gov.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.xk_kosovo_askdata_pxweb.get` · `GET /api/v1/en/ASKdata/` · passed 3/3 live tests, ~467 ms

Example:

```json
{
  "action": "data.xk_kosovo_askdata_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.xk_kosovo_askdata_pxweb.search` · `GET /api/v1/en/ASKdata` · passed 3/3 live tests, ~373 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.xk_kosovo_askdata_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://askdata.rks-gov.net.
Forms found: 3 (0 search).

