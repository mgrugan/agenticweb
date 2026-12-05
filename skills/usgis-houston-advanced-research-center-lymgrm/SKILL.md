# Houston Advanced Research Center

Public records and map data published by Houston Advanced Research Center in the United States: HIFLD US Natural Gas Liquid Pipelines, HIFLD US Electric Power Transmission Lines, TCEQ Segments 2022.

- **Category:** government
- **Website:** https://services2.arcgis.com/LYMgRMwHfrWWEg3s/arcgis/rest/services
- **API:** https://services2.arcgis.com/LYMgRMwHfrWWEg3s/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Houston Advanced Research Center

`government.usgis_houston_advanc_services.list` · `GET /services` · passed 3/3 live tests, ~1947 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_houston_advanc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HIFLD US Natural Gas Liquid Pipelines (Houston Advanced Research Center)

`government.usgis_houston_advanc_top1.get` · `GET /services/HIFLD_US_Natural_Gas_Liquid_Pipelines/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

It represents natural gas transmission hubs in the continguous U.S. These data originate from the U.S. Energy Information Administrartion.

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
  "action": "government.usgis_houston_advanc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HIFLD US Electric Power Transmission Lines (Houston Advanced Research Center)

`government.usgis_houston_advanc_top2.get` · `GET /services/HIFLD_US_Electric_Power_Transmission_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~614 ms

This feature class/shapefile is for the Homeland Infrastructure Foundation Level Database (HIFLD) and the Energy modelling and simulation community.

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
  "action": "government.usgis_houston_advanc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TCEQ Segments 2022 (Houston Advanced Research Center)

`government.usgis_houston_advanc_top3.get` · `GET /services/TCEQ_Segments_2022/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

TCEQ segments (circa 2022)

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
  "action": "government.usgis_houston_advanc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Houston Advanced Research Center

`government.usgis_houston_advanc_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~616 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HIFLD_US_Natural_Gas_Liquid_Pipelines"` |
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
  "action": "government.usgis_houston_advanc_rows.get",
  "inputs": {
    "service": "HIFLD_US_Natural_Gas_Liquid_Pipelines",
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

