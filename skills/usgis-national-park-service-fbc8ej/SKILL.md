# National Park Service

Public records and map data published by National Park Service in the United States: APPA Features and Facilities, APPA AT Communities, Yosemite National Park - Closures - Open Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/fBc8EJBxQRMcHlei/arcgis/rest/services
- **API:** https://services1.arcgis.com/fBc8EJBxQRMcHlei/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~1975 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_park_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### APPA Features and Facilities (National Park Service)

`government.usgis_national_park_top1.get` · `GET /services/ANST_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Appalachian National Scenic Trail - Official Features and Facilities - 04-24-2026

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
  "action": "government.usgis_national_park_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Yosemite National Park - Closures - Open Data (National Park Service)

`government.usgis_national_park_top3.get` · `GET /services/YOSE_Closures_public/FeatureServer/11/query` · passed 3/3 live tests, ~62 ms

Closures and alerts in Yosemite National Park.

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
  "action": "government.usgis_national_park_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Park Service

`government.usgis_national_park_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ANST_Facilities"` |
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
  "action": "government.usgis_national_park_rows.get",
  "inputs": {
    "service": "ANST_Facilities",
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

- `/services/AT_Communities/FeatureServer/0/query`: failed live test: site returned an error

