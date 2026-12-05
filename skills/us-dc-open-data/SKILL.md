# Open Data DC

Search Washington DC government datasets: building permits, property, business licences, crime, transport.

- **Category:** places
- **Website:** https://opendata.dc.gov/
- **API:** https://opendata.dc.gov
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search DC datasets

`places.us_dc_open_data_washington_dc.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~321 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"permits"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_dc_open_data_washington_dc.search",
  "inputs": {
    "q": "permits",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.dc.gov.

