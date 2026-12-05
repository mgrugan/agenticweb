# TSC GIS Team

Public records and map data published by TSC GIS Team in the United States: Zoning2015, leaf schedule2017, sanitation routes.

- **Category:** government
- **Website:** https://services6.arcgis.com/gIGRuiWOspp3Mo76/arcgis/rest/services
- **API:** https://services6.arcgis.com/gIGRuiWOspp3Mo76/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by TSC GIS Team

`government.usgis_tsc_gis_team_g_services.list` · `GET /services` · passed 3/3 live tests, ~729 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tsc_gis_team_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning2015 (TSC GIS Team)

`government.usgis_tsc_gis_team_g_top1.get` · `GET /services/Zoning2015/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

Zoning update October 2015 added Airport area based on Airleas.dwg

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
  "action": "government.usgis_tsc_gis_team_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Leaf schedule2017 (TSC GIS Team)

`government.usgis_tsc_gis_team_g_top2.get` · `GET /services/leaf_schedule2015/FeatureServer/0/query` · passed 3/3 live tests, ~183 ms

Leaf Removal Schedule for 2015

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
  "action": "government.usgis_tsc_gis_team_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sanitation routes (TSC GIS Team)

`government.usgis_tsc_gis_team_g_top3.get` · `GET /services/sanitation_routes/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Independence, Kansas Sanitation Routes for 2015 updated in October 2015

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
  "action": "government.usgis_tsc_gis_team_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by TSC GIS Team

`government.usgis_tsc_gis_team_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning2015"` |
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
  "action": "government.usgis_tsc_gis_team_g_rows.get",
  "inputs": {
    "service": "Zoning2015",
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

