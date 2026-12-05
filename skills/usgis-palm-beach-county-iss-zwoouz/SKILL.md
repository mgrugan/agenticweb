# Palm Beach County ISS

Public records and map data published by Palm Beach County ISS in the United States: FLOODZONE 2024, FEMA FLOODZONE CHNG 2017 2024, MUNICIPALITIES.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Palm Beach County ISS

`government.usgis_palm_beach_cou_services.list` · `GET /services` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_palm_beach_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FLOODZONE 2024 (Palm Beach County ISS)

`government.usgis_palm_beach_cou_top1.get` · `GET /services/FEMA_FLOODZONE_2024_New/FeatureServer/45/query` · passed 3/3 live tests, ~77 ms

Effective Flood Zones for Palm Beach County.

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
  "action": "government.usgis_palm_beach_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA FLOODZONE CHNG 2017 2024 (Palm Beach County ISS)

`government.usgis_palm_beach_cou_top2.get` · `GET /services/FEMA_FLOODZONE_CHNG_2017_2024/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

FEMA_FLOODZONE_CHNG_2017_2024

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
  "action": "government.usgis_palm_beach_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MUNICIPALITIES (Palm Beach County ISS)

`government.usgis_palm_beach_cou_top3.get` · `GET /services/MUNICIPALITIES/FeatureServer/48/query` · passed 3/3 live tests, ~87 ms

To show the geographic boundary of Palm Beach County and the incorporated communities that are within.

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
  "action": "government.usgis_palm_beach_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Palm Beach County ISS

`government.usgis_palm_beach_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FEMA_FLOODZONE_2024_New"` |
| `layer` | yes | integer | `45` |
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
  "action": "government.usgis_palm_beach_cou_rows.get",
  "inputs": {
    "service": "FEMA_FLOODZONE_2024_New",
    "layer": 45,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

