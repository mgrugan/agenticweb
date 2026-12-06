# CityBikes

Live bike-share availability in hundreds of cities: how many bikes and free docks each station has right now.

- **Category:** travel
- **Website:** https://api.citybik.es/v2/
- **API:** https://api.citybik.es
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all bike-share networks and their cities

`travel.citybikes_networks.list` · `GET /v2/networks` · passed 3/3 live tests, ~473 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fields` | no | string |  |

Example:

```json
{
  "action": "travel.citybikes_networks.list",
  "inputs": {}
}
```

### Stations with free bikes and empty docks for a bike-share network

`travel.citybikes_stations.get` · `GET /v2/networks/{network}` · passed 3/3 live tests, ~388 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `network` | yes | string | `"dublinbikes"` |

Example:

```json
{
  "action": "travel.citybikes_stations.get",
  "inputs": {
    "network": "dublinbikes"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.citybik.es.

