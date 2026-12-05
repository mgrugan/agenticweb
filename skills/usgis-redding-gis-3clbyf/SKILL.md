# Redding GIS

Public records and map data published by Redding GIS in the United States: ShastaCountyParcels, ShastaCountyLimit, City Limit Boundary for Redding.

- **Category:** government
- **Website:** https://services2.arcgis.com/3cLBYFivUvlzVu0H/arcgis/rest/services
- **API:** https://services2.arcgis.com/3cLBYFivUvlzVu0H/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Redding GIS

`government.usgis_redding_gis_3c_services.list` · `GET /services` · passed 3/3 live tests, ~973 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_redding_gis_3c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ShastaCountyParcels (Redding GIS)

`government.usgis_redding_gis_3c_top1.get` · `GET /services/ShastaCountyParcels/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Shasta County Parcels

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
  "action": "government.usgis_redding_gis_3c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ShastaCountyLimit (Redding GIS)

`government.usgis_redding_gis_3c_top2.get` · `GET /services/ShastaCountyLimit/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Shasta County Limit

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
  "action": "government.usgis_redding_gis_3c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limit Boundary for Redding (Redding GIS)

`government.usgis_redding_gis_3c_top3.get` · `GET /services/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

This service depicts the official corporate limits of the City of Redding, providing critical boundary data for municipal governance and planning. Layer last updated 6/16/21 to include newly annexed area in the City (Annextion No. AN-1-04 and Campo Called Area)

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
  "action": "government.usgis_redding_gis_3c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Redding GIS

`government.usgis_redding_gis_3c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ShastaCountyParcels"` |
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
  "action": "government.usgis_redding_gis_3c_rows.get",
  "inputs": {
    "service": "ShastaCountyParcels",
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

