# Metro Transit NexTrip (Minneapolis-St Paul)

List Twin Cities transit routes and get live departures for a stop.

- **Category:** travel
- **Website:** https://svc.metrotransit.org/swagger/index.html
- **API:** https://svc.metrotransit.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### All routes

`travel.us_metro_transit_nex_transit.list` · `GET /nextrip/routes` · passed 3/3 live tests, ~124 ms

Example:

```json
{
  "action": "travel.us_metro_transit_nex_transit.list",
  "inputs": {}
}
```

### Transit agencies in the region

`travel.us_metro_transit_nex_transit2.list` · `GET /nextrip/agencies` · passed 3/3 live tests, ~169 ms

Example:

```json
{
  "action": "travel.us_metro_transit_nex_transit2.list",
  "inputs": {}
}
```

### Live departures for a stop

`travel.us_metro_transit_nex_transit.get` · `GET /nextrip/{stop_id}` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stop_id` | yes | integer | `56026` |

Example:

```json
{
  "action": "travel.us_metro_transit_nex_transit.get",
  "inputs": {
    "stop_id": 56026
  }
}
```

## Site map

Crawled 1 page(s) on https://svc.metrotransit.org.

