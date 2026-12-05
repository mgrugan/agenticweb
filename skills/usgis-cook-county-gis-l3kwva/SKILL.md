# Cook County GIS

Public records and map data published by Cook County GIS in the United States: PLSS Public View, Evacuation Zone Layer, Emergency Closure Areas Layer.

- **Category:** government
- **Website:** https://services.arcgis.com/L3KwVADPEG6iD24f/arcgis/rest/services
- **API:** https://services.arcgis.com/L3KwVADPEG6iD24f/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cook County GIS

`government.usgis_cook_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~394 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cook_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLSS Public View (Cook County GIS)

`government.usgis_cook_county_gi_top1.get` · `GET /services/PLSS_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

This layer represents the PLSS within Cook County MN.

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
  "action": "government.usgis_cook_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Zone Layer (Cook County GIS)

`government.usgis_cook_county_gi_top2.get` · `GET /services/Evacuation_Zones_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Evacuation Zones delineated by the Sheriff's Office during emergency events in Cook County, MN. The status of each zone is defined following the national standard for wildfire response, Ready, Set, Go!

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
  "action": "government.usgis_cook_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Emergency Closure Areas Layer (Cook County GIS)

`government.usgis_cook_county_gi_top3.get` · `GET /services/Closures_view/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Emergency Closure Areas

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
  "action": "government.usgis_cook_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Cook County GIS

`government.usgis_cook_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PLSS_Public_View"` |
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
  "action": "government.usgis_cook_county_gi_rows.get",
  "inputs": {
    "service": "PLSS_Public_View",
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

