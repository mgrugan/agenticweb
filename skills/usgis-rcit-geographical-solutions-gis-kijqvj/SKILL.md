# RCIT Geographical Solutions (GIS)

Public records and map data published by RCIT Geographical Solutions (GIS) in the United States: Stormwater, SCHOOLS, WILDOMAR STREET SWEEPING.

- **Category:** government
- **Website:** https://services6.arcgis.com/kIJQVjhDSsSdR0Xt/arcgis/rest/services
- **API:** https://services6.arcgis.com/kIJQVjhDSsSdR0Xt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by RCIT Geographical Solutions (GIS)

`government.usgis_rcit_geographi_services.list` · `GET /services` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rcit_geographi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stormwater (RCIT Geographical Solutions (GIS))

`government.usgis_rcit_geographi_top1.get` · `GET /services/WILDOMAR_STORMWATER/FeatureServer/29/query` · passed 3/3 live tests, ~184 ms

Stormwater layers for the city of Wildomar, CA.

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
  "action": "government.usgis_rcit_geographi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SCHOOLS (RCIT Geographical Solutions (GIS))

`government.usgis_rcit_geographi_top2.get` · `GET /services/SCHOOLS/FeatureServer/5/query` · passed 3/3 live tests, ~81 ms

Feature Class published from Interwest SDE.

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
  "action": "government.usgis_rcit_geographi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WILDOMAR STREET SWEEPING (RCIT Geographical Solutions (GIS))

`government.usgis_rcit_geographi_top3.get` · `GET /services/Overall_Street_Sweeping_Map/FeatureServer/2/query` · passed 3/3 live tests, ~101 ms

Sections, Intersections, and Tracts for Street Sweeping within the City of Wildomar, CA.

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
  "action": "government.usgis_rcit_geographi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by RCIT Geographical Solutions (GIS)

`government.usgis_rcit_geographi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WILDOMAR_STORMWATER"` |
| `layer` | yes | integer | `29` |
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
  "action": "government.usgis_rcit_geographi_rows.get",
  "inputs": {
    "service": "WILDOMAR_STORMWATER",
    "layer": 29,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

