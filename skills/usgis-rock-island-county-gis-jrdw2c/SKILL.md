# Rock Island County GIS

Public records and map data published by Rock Island County GIS in the United States: Enterprise Zones WFL, Regulatory Flood Hazard (feature layer).

- **Category:** government
- **Website:** https://services.arcgis.com/jRdW2C5yC2ODnIA7/arcgis/rest/services
- **API:** https://services.arcgis.com/jRdW2C5yC2ODnIA7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rock Island County GIS

`government.usgis_rock_island_co_services.list` · `GET /services` · passed 3/3 live tests, ~212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rock_island_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Enterprise Zones WFL (Rock Island County GIS)

`government.usgis_rock_island_co_top1.get` · `GET /services/Enterprise_Zones_WFL/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Current and Proposed Enterprise Zones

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
  "action": "government.usgis_rock_island_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regulatory Flood Hazard (feature layer) (Rock Island County GIS)

`government.usgis_rock_island_co_top2.get` · `GET /services/Regulatory_Flood_Hazard/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

FEMA 2010 DFIRM showing the regulatory flood hazard and the levee-protected areas of Rock Island County, IL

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
  "action": "government.usgis_rock_island_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rock Island County GIS

`government.usgis_rock_island_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Enterprise_Zones_WFL"` |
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
  "action": "government.usgis_rock_island_co_rows.get",
  "inputs": {
    "service": "Enterprise_Zones_WFL",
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

