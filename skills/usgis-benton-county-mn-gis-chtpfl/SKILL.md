# Benton County MN GIS

Public records and map data published by Benton County MN GIS in the United States: Benton Co Data, DrainageCenterlines.

- **Category:** government
- **Website:** https://services.arcgis.com/cHtpFLI4WlqULV8k/arcgis/rest/services
- **API:** https://services.arcgis.com/cHtpFLI4WlqULV8k/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Benton County MN GIS

`government.usgis_benton_county_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_benton_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Benton Co Data (Benton County MN GIS)

`government.usgis_benton_county_top1.get` · `GET /services/Benton_Co_Data/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Benton County Mn Parcels and Address Points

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
  "action": "government.usgis_benton_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DrainageCenterlines (Benton County MN GIS)

`government.usgis_benton_county_top2.get` · `GET /services/DrainageCenterlines/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Centerlines and dissolved centerlines for DDB lookup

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
  "action": "government.usgis_benton_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Benton County MN GIS

`government.usgis_benton_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Benton_Co_Data"` |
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
  "action": "government.usgis_benton_county_rows.get",
  "inputs": {
    "service": "Benton_Co_Data",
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

