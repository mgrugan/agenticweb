# Florida Department of Revenue and the 67 - County Property Appraisers.

Public records and map data published by Florida Department of Revenue and the 67 - County Property Appraisers. in the United States: Regionally Significant Assets WFL1, Atlantic Beach, EMDistrict1 WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/keLQ6SArK9gpAc22/arcgis/rest/services
- **API:** https://services3.arcgis.com/keLQ6SArK9gpAc22/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Revenue and the…

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

List the map data services published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Regionally Significant Assets WFL1 (Florida Department of Revenue and the 67 …

`government.usgis_florida_depart_top1.get` · `GET /services/Regionally_Significant_Assets_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~63 ms

Regionally Significant Assets WFL1, published by Florida Department of Revenue and the 67 - County Property Appraisers.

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
  "action": "government.usgis_florida_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EMDistrict1 WFL1 (Florida Department of Revenue and the 67 - County Property …

`government.usgis_florida_depart_top3.get` · `GET /services/EMDistrict1_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

EMDistrict1 WFL1, published by Florida Department of Revenue and the 67 - County Property Appraisers.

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
  "action": "government.usgis_florida_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Department of Revenue and t…

`government.usgis_florida_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~7 ms

Get rows from any data layer published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Regionally_Significant_Assets_WFL1"` |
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
  "action": "government.usgis_florida_depart_rows.get",
  "inputs": {
    "service": "Regionally_Significant_Assets_WFL1",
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

## Not used

- `/services/Atlantic_Beach/FeatureServer/0/query`: failed live test: site returned an error

