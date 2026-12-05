# Amtraker (Amtrak live data)

Look up an Amtrak station and the trains currently scheduled through it, from Amtrak's public train tracker.

- **Category:** travel
- **Website:** https://github.com/piemadd/amtrak
- **API:** https://api-v3.amtraker.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Station facts and trains serving it now

`travel.us_amtraker_stations_rail.get` · `GET /v3/stations/{stationCode}` · passed 3/3 live tests, ~396 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stationCode` | yes | string | `"NYP"` |

Example:

```json
{
  "action": "travel.us_amtraker_stations_rail.get",
  "inputs": {
    "stationCode": "NYP"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

