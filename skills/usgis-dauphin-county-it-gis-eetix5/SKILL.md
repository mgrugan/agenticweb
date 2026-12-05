# Dauphin County IT/GIS

Public records and map data published by Dauphin County IT/GIS in the United States: 2050 Scoring WFL1, Magisterial Districts.

- **Category:** government
- **Website:** https://services2.arcgis.com/EEtiX55QzkHKYQKY/arcgis/rest/services
- **API:** https://services2.arcgis.com/EEtiX55QzkHKYQKY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dauphin County IT/GIS

`government.usgis_dauphin_county_services.list` · `GET /services` · passed 3/3 live tests, ~2037 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dauphin_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2050 Scoring WFL1 (Dauphin County IT/GIS)

`government.usgis_dauphin_county_top1.get` · `GET /services/2050_Scoring_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

2050 Scoring WFL1, published by Dauphin County IT/GIS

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
  "action": "government.usgis_dauphin_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dauphin County IT/GIS

`government.usgis_dauphin_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2050_Scoring_WFL1"` |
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
  "action": "government.usgis_dauphin_county_rows.get",
  "inputs": {
    "service": "2050_Scoring_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/DC_Magisterial_Districts/FeatureServer/0/query`: failed live test: site returned an error

