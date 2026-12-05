# TOC GIS Dept

Public records and map data published by TOC GIS Dept in the United States: ZoningOverhaulLayers, Fairview Cemetery Lots.

- **Category:** government
- **Website:** https://services1.arcgis.com/umAze4B28rywBpwB/arcgis/rest/services
- **API:** https://services1.arcgis.com/umAze4B28rywBpwB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by TOC GIS Dept

`government.usgis_toc_gis_dept_u_services.list` · `GET /services` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_toc_gis_dept_u_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ZoningOverhaulLayers (TOC GIS Dept)

`government.usgis_toc_gis_dept_u_top1.get` · `GET /services/ZoningOverhaulLayers/FeatureServer/59/query` · passed 3/3 live tests, ~166 ms

Zoning Overhaul layers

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
  "action": "government.usgis_toc_gis_dept_u_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by TOC GIS Dept

`government.usgis_toc_gis_dept_u_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ZoningOverhaulLayers"` |
| `layer` | yes | integer | `59` |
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
  "action": "government.usgis_toc_gis_dept_u_rows.get",
  "inputs": {
    "service": "ZoningOverhaulLayers",
    "layer": 59,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Fairview_Cemetery_Lots/FeatureServer/0/query`: failed live test: site returned an error

