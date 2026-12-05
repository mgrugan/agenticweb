# Wiener Linien Real-Time (Vienna transit)

Get live departures for a Vienna public transport stop.

- **Category:** travel
- **Website:** https://www.wienerlinien.at/open-data
- **API:** https://www.wienerlinien.at
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Live departures for a stop

`travel.at_wiener_linien_rea_vienna.get` · `GET /ogd_realtime/monitor` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stopId` | yes | integer | `147` |

Example:

```json
{
  "action": "travel.at_wiener_linien_rea_vienna.get",
  "inputs": {
    "stopId": 147
  }
}
```

## Site map

Crawled 3 page(s) on https://www.wienerlinien.at.
Forms found: 6 (0 search).

