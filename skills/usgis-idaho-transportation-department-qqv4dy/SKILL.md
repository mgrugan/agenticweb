# Idaho Transportation Department

Public records and map data published by Idaho Transportation Department in the United States: ITD Online PHVIII, HistoricalMarkerSigns ViewLayer, ITD Online PHVII Update.

- **Category:** government
- **Website:** https://services1.arcgis.com/Qqv4dYPC8Vv8e3c3/arcgis/rest/services
- **API:** https://services1.arcgis.com/Qqv4dYPC8Vv8e3c3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Transportation Department

`government.usgis_idaho_transpor_services.list` · `GET /services` · passed 3/3 live tests, ~285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_transpor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ITD Online PHVIII (Idaho Transportation Department)

`government.usgis_idaho_transpor_top1.get` · `GET /services/ITD_Online_PHVIII/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

ITD Phase IX Update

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
  "action": "government.usgis_idaho_transpor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ITD Online PHVII Update (Idaho Transportation Department)

`government.usgis_idaho_transpor_top3.get` · `GET /services/ITD_Online_PHVII_Update/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

ITD Phase VII - Year 2&3 Update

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
  "action": "government.usgis_idaho_transpor_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Idaho Transportation Department

`government.usgis_idaho_transpor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ITD_Online_PHVIII"` |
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
  "action": "government.usgis_idaho_transpor_rows.get",
  "inputs": {
    "service": "ITD_Online_PHVIII",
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

- `/services/HistoricalMarkerSigns_ViewLayer/FeatureServer/0/query`: failed live test: site returned an error

