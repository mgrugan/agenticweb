# Southeast Michigan Council of Governments.

Public records and map data published by Southeast Michigan Council of Governments. in the United States: Danville Analysis Map WFL1, Appleton City Boundary, PD Tracts App 2.

- **Category:** government
- **Website:** https://services2.arcgis.com/PpbvckyUgaYqseNQ/arcgis/rest/services
- **API:** https://services2.arcgis.com/PpbvckyUgaYqseNQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southeast Michigan Council of Governm…

`government.usgis_southeast_mich_services.list` · `GET /services` · passed 3/3 live tests, ~2568 ms

List the map data services published by Southeast Michigan Council of Governments.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_southeast_mich_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Danville Analysis Map WFL1 (Southeast Michigan Council of Governments.)

`government.usgis_southeast_mich_top1.get` · `GET /services/Danville_Analysis_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~183 ms

Danville Data Analysis Map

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
  "action": "government.usgis_southeast_mich_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Appleton City Boundary (Southeast Michigan Council of Governments.)

`government.usgis_southeast_mich_top2.get` · `GET /services/Appleton_City_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Appleton City Boundary, published by Southeast Michigan Council of Governments.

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
  "action": "government.usgis_southeast_mich_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PD Tracts App 2 (Southeast Michigan Council of Governments.)

`government.usgis_southeast_mich_top3.get` · `GET /services/PD_Tracts_App_2/FeatureServer/1/query` · passed 3/3 live tests, ~98 ms

updated tracts for app 9/9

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
  "action": "government.usgis_southeast_mich_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Southeast Michigan Council of Gover…

`government.usgis_southeast_mich_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

Get rows from any data layer published by Southeast Michigan Council of Governments.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Danville_Analysis_Map_WFL1"` |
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
  "action": "government.usgis_southeast_mich_rows.get",
  "inputs": {
    "service": "Danville_Analysis_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

