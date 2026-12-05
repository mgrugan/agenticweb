# Jackson County GIS

Public records and map data published by Jackson County GIS in the United States: CityLimits2020 - hosted, HostedPlanningOverlays, IRObenchain.

- **Category:** government
- **Website:** https://services1.arcgis.com/DwYBkWQPdaJNWrPG/arcgis/rest/services
- **API:** https://services1.arcgis.com/DwYBkWQPdaJNWrPG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jackson County GIS

`government.usgis_jackson_county_services.list` · `GET /services` · passed 3/3 live tests, ~375 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jackson_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimits2020 - hosted (Jackson County GIS)

`government.usgis_jackson_county_top1.get` · `GET /services/CityLimits2020/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

City Limits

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
  "action": "government.usgis_jackson_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HostedPlanningOverlays (Jackson County GIS)

`government.usgis_jackson_county_top2.get` · `GET /services/HostedPlanningOverlays/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Planning Overlays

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
  "action": "government.usgis_jackson_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IRObenchain (Jackson County GIS)

`government.usgis_jackson_county_top3.get` · `GET /services/IRObenchain/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Obenchain IR 202009091400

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
  "action": "government.usgis_jackson_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jackson County GIS

`government.usgis_jackson_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimits2020"` |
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
  "action": "government.usgis_jackson_county_rows.get",
  "inputs": {
    "service": "CityLimits2020",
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

