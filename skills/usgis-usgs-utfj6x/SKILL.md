# USGS

Public records and map data published by USGS in the United States: Power AL, Power IL, NewMadrid MultiScenario Counties.

- **Category:** government
- **Website:** https://services1.arcgis.com/utFj6xjAHT9GdIit/arcgis/rest/services
- **API:** https://services1.arcgis.com/utFj6xjAHT9GdIit/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_usgs_utfj6x_services.list` · `GET /services` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_utfj6x_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Power AL (USGS)

`government.usgis_usgs_utfj6x_top1.get` · `GET /services/Power_AL/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

CUSEC RCOP project power outage EEI. Data automatically collected from AL power providers.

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
  "action": "government.usgis_usgs_utfj6x_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Power IL (USGS)

`government.usgis_usgs_utfj6x_top2.get` · `GET /services/Power_IL/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

CUSEC RCOP project power outage EEI. Data automatically collected from IL power providers.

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
  "action": "government.usgis_usgs_utfj6x_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NewMadrid MultiScenario Counties (USGS)

`government.usgis_usgs_utfj6x_top3.get` · `GET /services/NewMadrid_MultiScenario_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~207 ms

NewMadrid MultiScenario Counties, published by USGS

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
  "action": "government.usgis_usgs_utfj6x_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USGS

`government.usgis_usgs_utfj6x_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Power_AL"` |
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
  "action": "government.usgis_usgs_utfj6x_rows.get",
  "inputs": {
    "service": "Power_AL",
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

