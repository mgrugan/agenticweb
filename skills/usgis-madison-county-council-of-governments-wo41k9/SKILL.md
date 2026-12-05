# Madison County Council of Governments

Public records and map data published by Madison County Council of Governments in the United States: HistoricPendletonLocations, idnr dhpa historic properties, Fortville Ingalls Lapel Pendleton Hancock County WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/WO41K9zxsNclVVfS/arcgis/rest/services
- **API:** https://services.arcgis.com/WO41K9zxsNclVVfS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Madison County Council of Governments

`government.usgis_madison_county_services.list` · `GET /services` · passed 3/3 live tests, ~348 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_madison_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HistoricPendletonLocations (Madison County Council of Governments)

`government.usgis_madison_county_top1.get` · `GET /services/HistoricPendletonLocations/FeatureServer/0/query` · passed 3/3 live tests, ~270 ms

Map of Historic Markers in the town of Pendleton, Madison County, Indiana.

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
  "action": "government.usgis_madison_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Idnr dhpa historic properties (Madison County Council of Governments)

`government.usgis_madison_county_top2.get` · `GET /services/idnr_dhpa_historic_properties/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

historic data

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
  "action": "government.usgis_madison_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fortville Ingalls Lapel Pendleton Hancock County WFL1 (Madison County Council…

`government.usgis_madison_county_top3.get` · `GET /services/Fortville___Ingalls___Lapel___Pendleton___Hancock_County_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~151 ms

Fortville / Ingalls / Lapel / Pendleton / Hancock County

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
  "action": "government.usgis_madison_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Madison County Council of Governments

`government.usgis_madison_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HistoricPendletonLocations"` |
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
  "action": "government.usgis_madison_county_rows.get",
  "inputs": {
    "service": "HistoricPendletonLocations",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

