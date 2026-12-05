# City of Ottawa

Public records and map data published by City of Ottawa in the United States: IM New Zoning By law Draft 1 IM, IM NewZoningOverlays Mar2025, IM Existing Zoning May 2024.

- **Category:** government
- **Website:** https://services.arcgis.com/G6F8XLCl5KtAlZ2G/arcgis/rest/services
- **API:** https://services.arcgis.com/G6F8XLCl5KtAlZ2G/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Ottawa

`government.usgis_city_of_ottawa_services.list` · `GET /services` · passed 3/3 live tests, ~949 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_ottawa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IM New Zoning By law Draft 1 IM (City of Ottawa)

`government.usgis_city_of_ottawa_top1.get` · `GET /services/New_Zoning_By_law_Draft_1_IM/FeatureServer/6/query` · passed 3/3 live tests, ~138 ms

New Zoning By_law Draft 1_IM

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
  "action": "government.usgis_city_of_ottawa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IM NewZoningOverlays Mar2025 (City of Ottawa)

`government.usgis_city_of_ottawa_top2.get` · `GET /services/IM_NewZoningOverlays_Mar2025/FeatureServer/2/query` · passed 3/3 live tests, ~125 ms

A compilation of all new zoning overlays within Draft 2 of the new Zoning By-law 2026-50.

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
  "action": "government.usgis_city_of_ottawa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IM Existing Zoning May 2024 (City of Ottawa)

`government.usgis_city_of_ottawa_top3.get` · `GET /services/Existing_Zoning_May_2024/FeatureServer/3/query` · passed 3/3 live tests, ~114 ms

Snapshot of existing Zoning By-law May 2024 - updated Oct 2024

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
  "action": "government.usgis_city_of_ottawa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Ottawa

`government.usgis_city_of_ottawa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"New_Zoning_By_law_Draft_1_IM"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_city_of_ottawa_rows.get",
  "inputs": {
    "service": "New_Zoning_By_law_Draft_1_IM",
    "layer": 6,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

