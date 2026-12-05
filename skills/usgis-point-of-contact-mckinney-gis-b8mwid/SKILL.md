# Point of Contact: McKinney GIS

Public records and map data published by Point of Contact: McKinney GIS in the United States: ADR 2023 Base Layers, ADR 2023 Population, ADR 2023 Residential Permits.

- **Category:** government
- **Website:** https://services1.arcgis.com/B8MwidgHpU2dWUmv/arcgis/rest/services
- **API:** https://services1.arcgis.com/B8MwidgHpU2dWUmv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Point of Contact: McKinney GIS

`government.usgis_point_of_conta_services.list` · `GET /services` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_point_of_conta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ADR 2023 Base Layers (Point of Contact: McKinney GIS)

`government.usgis_point_of_conta_top1.get` · `GET /services/ADR_2023_Base_Layers/FeatureServer/5/query` · passed 3/3 live tests, ~175 ms

ADR 2023 Base Layers, published by Point of Contact: McKinney GIS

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
  "action": "government.usgis_point_of_conta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ADR 2023 Population (Point of Contact: McKinney GIS)

`government.usgis_point_of_conta_top2.get` · `GET /services/ADR_2023_Population/FeatureServer/5/query` · passed 3/3 live tests, ~125 ms

Annual Development Report for 2023 Population layers.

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
  "action": "government.usgis_point_of_conta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ADR 2023 Residential Permits (Point of Contact: McKinney GIS)

`government.usgis_point_of_conta_top3.get` · `GET /services/ADR_2023_Residential_Permits/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

ADR 2023 Residential Permits, published by Point of Contact: McKinney GIS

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
  "action": "government.usgis_point_of_conta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Point of Contact: McKinney GIS

`government.usgis_point_of_conta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ADR_2023_Base_Layers"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_point_of_conta_rows.get",
  "inputs": {
    "service": "ADR_2023_Base_Layers",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

