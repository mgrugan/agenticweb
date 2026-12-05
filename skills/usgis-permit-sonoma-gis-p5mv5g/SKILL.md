# Permit Sonoma GIS

Public records and map data published by Permit Sonoma GIS in the United States: Sonoma County, City Limits, FireStations.

- **Category:** government
- **Website:** https://services1.arcgis.com/P5Mv5GY5S66M8Z1Q/arcgis/rest/services
- **API:** https://services1.arcgis.com/P5Mv5GY5S66M8Z1Q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Permit Sonoma GIS

`government.usgis_permit_sonoma_services.list` · `GET /services` · passed 3/3 live tests, ~765 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_permit_sonoma_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sonoma County (Permit Sonoma GIS)

`government.usgis_permit_sonoma_top1.get` · `GET /services/Sonoma_County/FeatureServer/0/query` · passed 3/3 live tests, ~48 ms

The jurisdictional boundary of Sonoma County, California.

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
  "action": "government.usgis_permit_sonoma_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (Permit Sonoma GIS)

`government.usgis_permit_sonoma_top2.get` · `GET /services/City_Limits_PSGIS/FeatureServer/0/query` · passed 3/3 live tests, ~39 ms

City Limit boundaries within Sonoma County.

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
  "action": "government.usgis_permit_sonoma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FireStations (Permit Sonoma GIS)

`government.usgis_permit_sonoma_top3.get` · `GET /services/FireStations/FeatureServer/0/query` · passed 3/3 live tests, ~36 ms

Fire Station layer from GIS.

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
  "action": "government.usgis_permit_sonoma_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Permit Sonoma GIS

`government.usgis_permit_sonoma_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sonoma_County"` |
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
  "action": "government.usgis_permit_sonoma_rows.get",
  "inputs": {
    "service": "Sonoma_County",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

