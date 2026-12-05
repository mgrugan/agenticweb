# Southern California Association of Governments

Public records and map data published by Southern California Association of Governments in the United States: SB79 WFL1, Ventura HistoricalEcology GIS Data, ElysianValley HistoricalEcology GIS Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZIL9uO234SBBPGL7/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZIL9uO234SBBPGL7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### SB79 WFL1 (Southern California Association of Governments)

`government.usgis_southern_calif_top1.get` · `GET /services/SB79_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

SB79 WFL1, published by Southern California Association of Governments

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
  "action": "government.usgis_southern_calif_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ventura HistoricalEcology GIS Data (Southern California Association of Govern…

`government.usgis_southern_calif_top2.get` · `GET /services/Ventura_HistoricalEcology_GIS_Data/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Geospatial data describing the historical conditions of the lower Santa Clara River, Ventura River, Oxnard Plain, and Ventura County Shoreline.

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
  "action": "government.usgis_southern_calif_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Southern California Association of …

`government.usgis_southern_calif_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

Get rows from any data layer published by Southern California Association of Governments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SB79_WFL1"` |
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
  "action": "government.usgis_southern_calif_rows.get",
  "inputs": {
    "service": "SB79_WFL1",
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

- `/services`: failed live test: response exceeds 1000000 bytes
- `/services/ElysianValley_HistoricalEcology_GIS_Data/FeatureServer/0/query`: failed live test: site returned an error

