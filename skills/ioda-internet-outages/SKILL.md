# IODA Internet Outage Detection

Georgia Tech's monitor of large internet outages by country. Useful for checking the reliability of a country's connectivity before locating operations there.

- **Category:** data
- **Website:** https://api.ioda.inetintel.cc.gatech.edu/v2/
- **API:** https://api.ioda.inetintel.cc.gatech.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Rank countries by internet outage severity over a time window

`data.ioda_internet_outage_internet.get` · `GET /v2/outages/summary` · passed 3/3 live tests, ~422 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | integer | `1764547200` |
| `until` | yes | integer | `1764633600` |
| `entityType` | no | string |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "data.ioda_internet_outage_internet.get",
  "inputs": {
    "from": 1764547200,
    "until": 1764633600,
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://api.ioda.inetintel.cc.gatech.edu.

