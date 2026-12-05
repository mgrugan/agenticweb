# Williams County GIS

Public records and map data published by Williams County GIS in the United States: County State Roads, Epping HalfMile ETA, Williams County Airport Hazard Area Overlay Map.

- **Category:** government
- **Website:** https://services1.arcgis.com/D85sDZoJyameepNh/arcgis/rest/services
- **API:** https://services1.arcgis.com/D85sDZoJyameepNh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### County State Roads (Williams County GIS)

`government.usgis_williams_count_top1.get` · `GET /services/County_State_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

Williams County, North Dakota roads Layer.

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
  "action": "government.usgis_williams_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Epping HalfMile ETA (Williams County GIS)

`government.usgis_williams_count_top2.get` · `GET /services/Epping_HalfMile_ETA/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

City of Epping 1/2 Mile ETA.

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
  "action": "government.usgis_williams_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Williams County Airport Hazard Area Overlay Map (Williams County GIS)

`government.usgis_williams_count_top3.get` · `GET /services/Williams_County_Airport_Hazard_Area_Overlay_Map/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Feature for new airport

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
  "action": "government.usgis_williams_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Williams County GIS

`government.usgis_williams_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_State_Roads"` |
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
  "action": "government.usgis_williams_count_rows.get",
  "inputs": {
    "service": "County_State_Roads",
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

- `/services`: failed live test: unstable response shape

