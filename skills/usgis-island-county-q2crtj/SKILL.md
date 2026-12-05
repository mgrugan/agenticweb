# Island County

Public records and map data published by Island County in the United States: Parcels, Plats, City Limits.

- **Category:** government
- **Website:** https://services6.arcgis.com/Q2crTJYujvn27IJC/arcgis/rest/services
- **API:** https://services6.arcgis.com/Q2crTJYujvn27IJC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Island County

`government.usgis_island_county_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_island_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Island County)

`government.usgis_island_county_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Parcel boundaries exported nightly from the Assessor's Office managed parcel fabric and joined with attributes related to owner information, values and size,...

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
  "action": "government.usgis_island_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Plats (Island County)

`government.usgis_island_county_top2.get` · `GET /services/Plats/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Plat Boundaries delineated by first merging all parcels in a plat and then extending the boundaries around private roads within the plat.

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
  "action": "government.usgis_island_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (Island County)

`government.usgis_island_county_top3.get` · `GET /services/City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

City Limits boundaries - derived from the tax code areas and the parcel layer, updated as needed.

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
  "action": "government.usgis_island_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Island County

`government.usgis_island_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_island_county_rows.get",
  "inputs": {
    "service": "Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

