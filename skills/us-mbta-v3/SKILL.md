# MBTA V3 API (Boston transit)

Get Boston-area transit lines, routes, stops and service alerts.

- **Category:** travel
- **Website:** https://api-v3.mbta.com/docs/swagger/index.html
- **API:** https://api-v3.mbta.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All transit lines

`travel.us_mbta_v3_transit.list` · `GET /lines` · passed 3/3 live tests, ~111 ms

Example:

```json
{
  "action": "travel.us_mbta_v3_transit.list",
  "inputs": {}
}
```

### One stop or station

`travel.us_mbta_v3_transit.get` · `GET /stops/{id}` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"place-north"` |

Example:

```json
{
  "action": "travel.us_mbta_v3_transit.get",
  "inputs": {
    "id": "place-north"
  }
}
```

### One route

`travel.us_mbta_v3_transit2.get` · `GET /routes/{id}` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"Red"` |

Example:

```json
{
  "action": "travel.us_mbta_v3_transit2.get",
  "inputs": {
    "id": "Red"
  }
}
```

## Site map

Crawled 1 page(s) on https://api-v3.mbta.com.

