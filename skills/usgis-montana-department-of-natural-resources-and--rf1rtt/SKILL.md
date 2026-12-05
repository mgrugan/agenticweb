# Montana Department of Natural Resources and Conservation

Public records and map data published by Montana Department of Natural Resources and Conservation in the United States: Stillwater County Addressing Layers 2022 WFL9, SWC County Boundary, Stillwater County Addressing Layers 2026.

- **Category:** government
- **Website:** https://services3.arcgis.com/Rf1RTtpioLAV4006/arcgis/rest/services
- **API:** https://services3.arcgis.com/Rf1RTtpioLAV4006/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Natural Resourc…

`government.usgis_montana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~175 ms

List the map data services published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stillwater County Addressing Layers 2022 WFL9 (Montana Department of Natural …

`government.usgis_montana_depart_top1.get` · `GET /services/Stillwater_County_Addressing_Layers_2022_WFL9/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Public view Map of Address Layers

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
  "action": "government.usgis_montana_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SWC County Boundary (Montana Department of Natural Resources and Conservation)

`government.usgis_montana_depart_top2.get` · `GET /services/SWC_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

County boundaries coincident with GCDB and Cadastral parcel data.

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
  "action": "government.usgis_montana_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stillwater County Addressing Layers 2026 (Montana Department of Natural Resou…

`government.usgis_montana_depart_top3.get` · `GET /services/Stillwater_County_Addressing_Layers_2026/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Base layers for all web apps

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
  "action": "government.usgis_montana_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montana Department of Natural Resou…

`government.usgis_montana_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Stillwater_County_Addressing_Layers_2022_WFL9"` |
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
  "action": "government.usgis_montana_depart_rows.get",
  "inputs": {
    "service": "Stillwater_County_Addressing_Layers_2022_WFL9",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

