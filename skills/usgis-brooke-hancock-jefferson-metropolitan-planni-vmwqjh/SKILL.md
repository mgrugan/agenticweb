# Brooke-Hancock-Jefferson Metropolitan Planning Commission

Public records and map data published by Brooke-Hancock-Jefferson Metropolitan Planning Commission in the United States: 2021to2024 TIP Feb22, 2016 Traffic Count Data, BHJ Brownfield Sites April 2017 2 WFL.

- **Category:** government
- **Website:** https://services6.arcgis.com/VMWQjhvXSDW1SmzX/arcgis/rest/services
- **API:** https://services6.arcgis.com/VMWQjhvXSDW1SmzX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Brooke-Hancock-Jefferson Metropolitan…

`government.usgis_brooke_hancock_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

List the map data services published by Brooke-Hancock-Jefferson Metropolitan Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_brooke_hancock_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2021to2024 TIP Feb22 (Brooke-Hancock-Jefferson Metropolitan Planning Commission)

`government.usgis_brooke_hancock_top1.get` · `GET /services/2021to2024_TIP_Feb22/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

This is a map of the current TIP cycle.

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
  "action": "government.usgis_brooke_hancock_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BHJ Brownfield Sites April 2017 2 WFL (Brooke-Hancock-Jefferson Metropolitan …

`government.usgis_brooke_hancock_top3.get` · `GET /services/BHJ_Brownfield_Sites_April_2017_2_WFL/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

BHJ Brownfield Site Layers as of April 2017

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
  "action": "government.usgis_brooke_hancock_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Brooke-Hancock-Jefferson Metropolit…

`government.usgis_brooke_hancock_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Brooke-Hancock-Jefferson Metropolitan Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2021to2024_TIP_Feb22"` |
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
  "action": "government.usgis_brooke_hancock_rows.get",
  "inputs": {
    "service": "2021to2024_TIP_Feb22",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/2016_Traffic_Count_Stations/FeatureServer/0/query`: failed live test: site returned an error

