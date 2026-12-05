# U.S. Census Bureau (USCB)

Public records and map data published by U.S. Census Bureau (USCB) in the United States: Project Feature Layers, Philly Zip Codes and Lead in Soils, CamdenCounty.

- **Category:** government
- **Website:** https://services5.arcgis.com/yCVH8H4hXcgEqeRw/arcgis/rest/services
- **API:** https://services5.arcgis.com/yCVH8H4hXcgEqeRw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~1285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Project Feature Layers (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top1.get` · `GET /services/Project_Feature_Layers/FeatureServer/10/query` · passed 3/3 live tests, ~97 ms

Feature layers in working map for Project 2 (Runoff) web tool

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Philly Zip Codes and Lead in Soils (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top2.get` · `GET /services/Philly_Zip_Codes_and_Lead_in_Soils_/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

This feature layer, utilizing National Geospatial Data Asset (NGDA) data from the U.S. Census Bureau, displays ZIP Code Tabulation Areas. These areas are approximate areal representations of U.S. Postal Service ZIP Code service areas.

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CamdenCounty (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top3.get` · `GET /services/CamdenCounty/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

CamdenCounty, published by U.S. Census Bureau (USCB)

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
  "action": "government.usgis_u_s_census_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Project_Feature_Layers"` |
| `layer` | yes | integer | `10` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "Project_Feature_Layers",
    "layer": 10,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

