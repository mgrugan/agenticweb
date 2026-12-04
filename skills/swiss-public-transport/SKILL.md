# Swiss Public Transport

Train, bus and tram timetables across Switzerland: find stations, plan a journey and see live departures.

- **Category:** travel
- **Website:** https://transport.opendata.ch/docs.html
- **API:** https://transport.opendata.ch
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Next departures from a station

`travel.swiss_public_transpo_departures.get` · `GET /v1/stationboard` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"Bern"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "travel.swiss_public_transpo_departures.get",
  "inputs": {
    "station": "Bern",
    "limit": 5
  }
}
```

### Find stations by name

`travel.swiss_public_transpo_stations.search` · `GET /v1/locations` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"Basel"` |

Example:

```json
{
  "action": "travel.swiss_public_transpo_stations.search",
  "inputs": {
    "query": "Basel"
  }
}
```

### Next connections between two places

`travel.swiss_public_transpo_journey.list` · `GET /v1/connections` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"Lausanne"` |
| `to` | yes | string | `"Genève"` |
| `limit` | no | integer | `2` |

Example:

```json
{
  "action": "travel.swiss_public_transpo_journey.list",
  "inputs": {
    "from": "Lausanne",
    "to": "Genève",
    "limit": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://transport.opendata.ch.

