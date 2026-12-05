# Managed by the NYC Parks ITT GIS Team.

Public records and map data published by Managed by the NYC Parks ITT GIS Team. in the United States: CANOPY Data Parks, Natural, Dev, ROW, Other land, SM Canopy Data, SM MajorRoads4.

- **Category:** government
- **Website:** https://services3.arcgis.com/xJHn8F2NTtwCMFtX/arcgis/rest/services
- **API:** https://services3.arcgis.com/xJHn8F2NTtwCMFtX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Managed by the NYC Parks ITT GIS Team

`government.usgis_managed_by_the_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

List the map data services published by Managed by the NYC Parks ITT GIS Team.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_managed_by_the_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CANOPY Data Parks, Natural, Dev, ROW, Other land (Managed by the NYC Parks IT…

`government.usgis_managed_by_the_top1.get` · `GET /services/CANOPY_OTHERLAND/FeatureServer/1/query` · passed 3/3 live tests, ~189 ms

Canopy data for: Parks, Natural, Developed / ROW / Other land (nonparks)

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
  "action": "government.usgis_managed_by_the_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SM Canopy Data (Managed by the NYC Parks ITT GIS Team.)

`government.usgis_managed_by_the_top2.get` · `GET /services/SM_Canopy_Data/FeatureServer/0/query` · passed 3/3 live tests, ~211 ms

Canopy data: all geographies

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
  "action": "government.usgis_managed_by_the_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SM MajorRoads4 (Managed by the NYC Parks ITT GIS Team.)

`government.usgis_managed_by_the_top3.get` · `GET /services/SM_MajorRoads4/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

SM_MajorRoads4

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
  "action": "government.usgis_managed_by_the_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Managed by the NYC Parks ITT GIS Team

`government.usgis_managed_by_the_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Managed by the NYC Parks ITT GIS Team.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CANOPY_OTHERLAND"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_managed_by_the_rows.get",
  "inputs": {
    "service": "CANOPY_OTHERLAND",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

