# Grand County GIS

Public records and map data published by Grand County GIS in the United States: EvacuationCenters, EastTroublesomeFireEvacZones, Utilities.

- **Category:** government
- **Website:** https://services2.arcgis.com/rgOADON5HWwafQzd/arcgis/rest/services
- **API:** https://services2.arcgis.com/rgOADON5HWwafQzd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Grand County GIS

`government.usgis_grand_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~363 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_grand_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EvacuationCenters (Grand County GIS)

`government.usgis_grand_county_g_top1.get` · `GET /services/EvacuationCenters/FeatureServer/0/query` · passed 3/3 live tests, ~188 ms

Evacuation Centers for the East Troublesome Fire - Updated 10/22/2020 1:22 pm MST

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
  "action": "government.usgis_grand_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EastTroublesomeFireEvacZones (Grand County GIS)

`government.usgis_grand_county_g_top2.get` · `GET /services/EastTroublesomeFireEvacZones/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

East Troublesome Creek Fire - Evacuation Routes per Grand County Sheriff's Office - Updated 10/22/2020 12:55 pm MST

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
  "action": "government.usgis_grand_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Utilities (Grand County GIS)

`government.usgis_grand_county_g_top3.get` · `GET /services/Utilities/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Fraser and Winter Park Utilities - 2/20/2018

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
  "action": "government.usgis_grand_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Grand County GIS

`government.usgis_grand_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EvacuationCenters"` |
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
  "action": "government.usgis_grand_county_g_rows.get",
  "inputs": {
    "service": "EvacuationCenters",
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

