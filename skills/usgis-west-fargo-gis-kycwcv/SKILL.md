# West Fargo GIS

Public records and map data published by West Fargo GIS in the United States: West Fargo City Limits, Transportation WFL1, West Fargo Zoning Districts.

- **Category:** government
- **Website:** https://services.arcgis.com/kycwcva1achR3cJA/arcgis/rest/services
- **API:** https://services.arcgis.com/kycwcva1achR3cJA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by West Fargo GIS

`government.usgis_west_fargo_gis_services.list` · `GET /services` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_west_fargo_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### West Fargo City Limits (West Fargo GIS)

`government.usgis_west_fargo_gis_top1.get` · `GET /services/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

This layer represents the current city limits of West Fargo, North Dakota.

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
  "action": "government.usgis_west_fargo_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transportation WFL1 (West Fargo GIS)

`government.usgis_west_fargo_gis_top2.get` · `GET /services/Transportation_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Used in the Community Risk Assessment Story Map for the Fire Department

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
  "action": "government.usgis_west_fargo_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### West Fargo Zoning Districts (West Fargo GIS)

`government.usgis_west_fargo_gis_top3.get` · `GET /services/CityZoning/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

This layer represents the current zoning districts of West Fargo, North Dakota.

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
  "action": "government.usgis_west_fargo_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by West Fargo GIS

`government.usgis_west_fargo_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimits"` |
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
  "action": "government.usgis_west_fargo_gis_rows.get",
  "inputs": {
    "service": "CityLimits",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

