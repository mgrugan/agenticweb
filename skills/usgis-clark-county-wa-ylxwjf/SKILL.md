# Clark County WA

Public records and map data published by Clark County WA in the United States: City Limits, Clark County Boundary, Black Hole Fire Evacuation Zones 2022 10 16.

- **Category:** government
- **Website:** https://services2.arcgis.com/ylxwjFBdCPBzP16d/arcgis/rest/services
- **API:** https://services2.arcgis.com/ylxwjFBdCPBzP16d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Clark County WA

`government.usgis_clark_county_w_services.list` · `GET /services` · passed 3/3 live tests, ~767 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clark_county_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (Clark County WA)

`government.usgis_clark_county_w_top1.get` · `GET /services/CityBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Municipal jurisdiction boundaries including Clark County.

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
  "action": "government.usgis_clark_county_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Clark County Boundary (Clark County WA)

`government.usgis_clark_county_w_top2.get` · `GET /services/Clark_County_Boundary/FeatureServer/149/query` · passed 3/3 live tests, ~113 ms

County Boundary - Clark County Boundary as established in 1880.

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
  "action": "government.usgis_clark_county_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Black Hole Fire Evacuation Zones 2022 10 16 (Clark County WA)

`government.usgis_clark_county_w_top3.get` · `GET /services/Black_Hole_Fire_Evacuation_Zones_2022_10_16/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Evacuation zones for the Black Hole Fire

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
  "action": "government.usgis_clark_county_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Clark County WA

`government.usgis_clark_county_w_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityBoundary"` |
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
  "action": "government.usgis_clark_county_w_rows.get",
  "inputs": {
    "service": "CityBoundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

