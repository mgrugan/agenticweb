# City of Surprise GIS Division

Public records and map data published by City of Surprise GIS Division in the United States: Water-SQL2, Corporate Limits, Voting Districts.

- **Category:** government
- **Website:** https://services.arcgis.com/rAkRDX3xCHZjZTGW/arcgis/rest/services
- **API:** https://services.arcgis.com/rAkRDX3xCHZjZTGW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Surprise GIS Division

`government.usgis_city_of_surpri_services.list` · `GET /services` · passed 3/3 live tests, ~320 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_surpri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water-SQL2 (City of Surprise GIS Division)

`government.usgis_city_of_surpri_top1.get` · `GET /services/Locator_Water/FeatureServer/2/query` · passed 3/3 live tests, ~201 ms

Water-SQL2, published by City of Surprise GIS Division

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
  "action": "government.usgis_city_of_surpri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Surprise GIS Division

`government.usgis_city_of_surpri_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Locator_Water"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_city_of_surpri_rows.get",
  "inputs": {
    "service": "Locator_Water",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Corporate_Limits/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Voting_Districts/FeatureServer/0/query`: failed live test: site returned an error

