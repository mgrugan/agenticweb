# Hood River County GIS

Public records and map data published by Hood River County GIS in the United States: Public Lands, Enterprise Zone 2021, Zoning Overlays: Hood River County.

- **Category:** government
- **Website:** https://services7.arcgis.com/xtfQPw7zwSRPkcfN/arcgis/rest/services
- **API:** https://services7.arcgis.com/xtfQPw7zwSRPkcfN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hood River County GIS

`government.usgis_hood_river_cou_services.list` · `GET /services` · passed 3/3 live tests, ~303 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hood_river_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Lands (Hood River County GIS)

`government.usgis_hood_river_cou_top1.get` · `GET /services/PublicLands/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

County, State & Federally owned taxlots in Hood River County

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
  "action": "government.usgis_hood_river_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zone 2021 (Hood River County GIS)

`government.usgis_hood_river_cou_top2.get` · `GET /services/EnterpriseZone2021/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Hood River County Enterprise Zones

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
  "action": "government.usgis_hood_river_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Overlays: Hood River County (Hood River County GIS)

`government.usgis_hood_river_cou_top3.get` · `GET /services/ZoningOverlays/FeatureServer/2/query` · passed 3/3 live tests, ~102 ms

Zoning overlay data for Hood River County detailing land use restrictions and special zoning designations to support planning and development.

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
  "action": "government.usgis_hood_river_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Hood River County GIS

`government.usgis_hood_river_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PublicLands"` |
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
  "action": "government.usgis_hood_river_cou_rows.get",
  "inputs": {
    "service": "PublicLands",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

