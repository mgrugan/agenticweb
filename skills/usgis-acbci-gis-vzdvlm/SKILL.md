# ACBCI GIS

Public records and map data published by ACBCI GIS in the United States: Andreas WFL, Loop3Murray WFL, Loop7Victor WFL.

- **Category:** government
- **Website:** https://services1.arcgis.com/vZDVlmMZaqT61d8y/arcgis/rest/services
- **API:** https://services1.arcgis.com/vZDVlmMZaqT61d8y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Andreas WFL (ACBCI GIS)

`government.usgis_acbci_gis_vzdv_top1.get` · `GET /services/Andreas_WFL/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Andreas Loop Trail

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
  "action": "government.usgis_acbci_gis_vzdv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loop3Murray WFL (ACBCI GIS)

`government.usgis_acbci_gis_vzdv_top2.get` · `GET /services/Loop3Murray_WFL/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Murray Loop Trail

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
  "action": "government.usgis_acbci_gis_vzdv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loop7Victor WFL (ACBCI GIS)

`government.usgis_acbci_gis_vzdv_top3.get` · `GET /services/Loop7Victor_WFL/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Victor Loop Trail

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
  "action": "government.usgis_acbci_gis_vzdv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ACBCI GIS

`government.usgis_acbci_gis_vzdv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Andreas_WFL"` |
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
  "action": "government.usgis_acbci_gis_vzdv_rows.get",
  "inputs": {
    "service": "Andreas_WFL",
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

## Not used

- `/services`: failed live test: unstable response shape

