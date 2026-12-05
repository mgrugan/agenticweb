# Collier county GMD

Public records and map data published by Collier county GMD in the United States: GMDCurrentProjects, Collier County Government Water Quality Monitoring in Collier County Florida, Stormwater Facilities.

- **Category:** government
- **Website:** https://services.arcgis.com/gpsfLuP1La0a1Iox/arcgis/rest/services
- **API:** https://services.arcgis.com/gpsfLuP1La0a1Iox/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Collier county GMD

`government.usgis_collier_county_services.list` · `GET /services` · passed 3/3 live tests, ~200 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_collier_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GMDCurrentProjects (Collier county GMD)

`government.usgis_collier_county_top1.get` · `GET /services/GMDCurrentProjects/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

Collier County Growth Management Department's Current Projects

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
  "action": "government.usgis_collier_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Collier County Government Water Quality Monitoring in Collier County Florida …

`government.usgis_collier_county_top2.get` · `GET /services/Collier_County_Government_Water_Quality_Monitoring_in_Collier_County_Florida_2_view/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

This map shows the locations of the surface water and groundwater sites that are or were monitored by Collier County Government in Collier County, Florida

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
  "action": "government.usgis_collier_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater Facilities (Collier county GMD)

`government.usgis_collier_county_top3.get` · `GET /services/Stormwater_Facilities/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

Stormwater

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
  "action": "government.usgis_collier_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Collier county GMD

`government.usgis_collier_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GMDCurrentProjects"` |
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
  "action": "government.usgis_collier_county_rows.get",
  "inputs": {
    "service": "GMDCurrentProjects",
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

