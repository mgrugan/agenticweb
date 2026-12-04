# iRail Belgian Trains

Live Belgian rail (SNCB/NMBS) departures and journey planning, including delays and platforms.

- **Category:** travel
- **Website:** https://docs.irail.be
- **API:** https://api.irail.be
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Live departures from a station

`travel.irail_belgian_trains_departures.get` · `GET /v1/liveboard/` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"Gent-Sint-Pieters"` |
| `format` | yes | string | `"json"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "travel.irail_belgian_trains_departures.get",
  "inputs": {
    "station": "Gent-Sint-Pieters",
    "format": "json"
  }
}
```

### Next train connections between two stations

`travel.irail_belgian_trains_journey.list` · `GET /v1/connections/` · passed 3/3 live tests, ~486 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"Brussels-Central"` |
| `to` | yes | string | `"Antwerp-Central"` |
| `format` | yes | string | `"json"` |
| `lang` | no | string |  |
| `results` | no | integer |  |

Example:

```json
{
  "action": "travel.irail_belgian_trains_journey.list",
  "inputs": {
    "from": "Brussels-Central",
    "to": "Antwerp-Central",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.irail.be.

