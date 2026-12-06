# US DOT National Transportation Atlas

Search the Bureau of Transportation Statistics map datasets: ports, freight corridors, airports, rail lines, intermodal facilities.

- **Category:** data
- **Website:** https://geodata.bts.gov/
- **API:** https://geodata.bts.gov
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search transportation datasets

`data.us_bts_geodata_catal_transport.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"ports"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "data.us_bts_geodata_catal_transport.search",
  "inputs": {
    "q": "ports",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://geodata.bts.gov.

