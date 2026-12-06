# ADSB.lol Flight Tracker

Live aircraft positions from a community ADS-B network: what planes are flying overhead, and where a flight is now.

- **Category:** travel
- **Website:** https://api.adsb.lol/docs
- **API:** https://api.adsb.lol
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a flight by its callsign

`travel.adsb_lol_flights_aircraft.get` · `GET /v2/callsign/{callsign}` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `callsign` | yes | string | `"BAW1"` |

Example:

```json
{
  "action": "travel.adsb_lol_flights_aircraft.get",
  "inputs": {
    "callsign": "BAW1"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.adsb.lol.
Publishes llms.txt.

## Not used

- `/v2/lat/{lat}/lon/{lon}/dist/{dist}`: needs too many specific identifiers

