# Texas Education Agency

Public records and map data published by Texas Education Agency in the United States: EPPs 5, Texas Outline, Counties.

- **Category:** government
- **Website:** https://services2.arcgis.com/5MVN2jsqIrNZD4tP/arcgis/rest/services
- **API:** https://services2.arcgis.com/5MVN2jsqIrNZD4tP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Education Agency

`government.usgis_texas_educatio_services.list` · `GET /services` · passed 3/3 live tests, ~1008 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_educatio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EPPs 5 (Texas Education Agency)

`government.usgis_texas_educatio_top1.get` · `GET /services/EPPs_5/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

EPP Layer updated 12-16-2025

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
  "action": "government.usgis_texas_educatio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties (Texas Education Agency)

`government.usgis_texas_educatio_top3.get` · `GET /services/Counties2019/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

This is the map for the 254 counties for Texas State.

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
  "action": "government.usgis_texas_educatio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Education Agency

`government.usgis_texas_educatio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EPPs_5"` |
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
  "action": "government.usgis_texas_educatio_rows.get",
  "inputs": {
    "service": "EPPs_5",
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

## Not used

- `/services/Texas_Outline/FeatureServer/0/query`: failed live test: site returned an error

