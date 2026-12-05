# North Carolina Geodetic Survey (NCGS)

Public records and map data published by North Carolina Geodetic Survey (NCGS) in the United States: Building Footprints (2010), North Carolina State and County Boundary Polygons, FRIS Review PolAreas.

- **Category:** government
- **Website:** https://services1.arcgis.com/YBWrN5qiESVpqi92/arcgis/rest/services
- **API:** https://services1.arcgis.com/YBWrN5qiESVpqi92/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Carolina Geodetic Survey (NCGS)

`government.usgis_north_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~200 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_carolina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Building Footprints (2010) (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top1.get` · `GET /services/NC_Risk_Building_Footprints/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

This data set is a collection of polygons representing the roof line of built structures wholly or partially within the State of North Carolina political boundary. The building footprints are closed polygons with a unique identifier.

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
  "action": "government.usgis_north_carolina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### North Carolina State and County Boundary Polygons (North Carolina Geodetic Su…

`government.usgis_north_carolina_top2.get` · `GET /services/ncgs_state_county_boundary/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Vector polygon dataset defining the official boundaries of the counties within North Carolina as well as the boundaries between North Carolina and the states which border North Carolina.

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
  "action": "government.usgis_north_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FRIS Review PolAreas (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top3.get` · `GET /services/FRIS_Review_PolAreas/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Review service for Preliminary Review Process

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
  "action": "government.usgis_north_carolina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Carolina Geodetic Survey (NCGS)

`government.usgis_north_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NC_Risk_Building_Footprints"` |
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
  "action": "government.usgis_north_carolina_rows.get",
  "inputs": {
    "service": "NC_Risk_Building_Footprints",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

