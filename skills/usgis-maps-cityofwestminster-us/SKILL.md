# maps.cityofwestminster.us

Public records and map data published by maps.cityofwestminster.us in the United States: CityLimits, ZIPCodes, OnStreetBikeLanes.

- **Category:** government
- **Website:** https://maps.cityofwestminster.us/server/rest/services
- **API:** https://maps.cityofwestminster.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.cityofwestminster.us

`government.usgis_maps_cityofwes_services.list` · `GET /services` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofwes_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimits (maps.cityofwestminster.us)

`government.usgis_maps_cityofwes_top1.get` · `GET /services/Base_Data/CityLimits/MapServer/0/query` · passed 3/3 live tests, ~65 ms

City limit boundary of the City of Westminster, Colorado.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofwes_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ZIPCodes (maps.cityofwestminster.us)

`government.usgis_maps_cityofwes_top2.get` · `GET /services/Base_Data/ZIPCodes/MapServer/0/query` · passed 3/3 live tests, ~645 ms

Zip code boundaries in the City of Westminster, Colorado

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofwes_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OnStreetBikeLanes (maps.cityofwestminster.us)

`government.usgis_maps_cityofwes_top3.get` · `GET /services/Transportation/OnStreetBikeLanes/MapServer/0/query` · passed 3/3 live tests, ~678 ms

On street bike lanes in the City of Westminster, Colorado.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_cityofwes_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.cityofwestminster.us.

