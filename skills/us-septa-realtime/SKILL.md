# SEPTA Real-Time (Philadelphia transit)

See where Philadelphia regional rail trains are right now and find stations near a point.

- **Category:** travel
- **Website:** https://www3.septa.org/
- **API:** https://www3.septa.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Live positions and lateness of regional rail trains

`travel.us_septa_realtime_transit.get` · `GET /api/TrainView/index.php` · passed 3/3 live tests, ~113 ms

Example:

```json
{
  "action": "travel.us_septa_realtime_transit.get",
  "inputs": {}
}
```

### Stations or stops near a point

`travel.us_septa_realtime_transit2.get` · `GET /api/locations/get_locations.php` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lon` | yes | number | `-75.16` |
| `lat` | yes | number | `39.95` |
| `radius` | yes | number | `0.5` |
| `type` | yes | string | `"rail_stations"` |

Example:

```json
{
  "action": "travel.us_septa_realtime_transit2.get",
  "inputs": {
    "lon": -75.16,
    "lat": 39.95,
    "radius": 0.5,
    "type": "rail_stations"
  }
}
```

## Site map

Crawled 1 page(s) on https://www3.septa.org.

