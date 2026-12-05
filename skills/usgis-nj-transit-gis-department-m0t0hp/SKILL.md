# NJ TRANSIT GIS Department

Public records and map data published by NJ TRANSIT GIS Department in the United States: Light Rail Lines of NJ Transit, Light Rail Stations of NJ Transit, Bus Terminals of NJ Transit.

- **Category:** government
- **Website:** https://services6.arcgis.com/M0t0HPE53pFK525U/arcgis/rest/services
- **API:** https://services6.arcgis.com/M0t0HPE53pFK525U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NJ TRANSIT GIS Department

`government.usgis_nj_transit_gis_services.list` · `GET /services` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nj_transit_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Light Rail Lines of NJ Transit (NJ TRANSIT GIS Department)

`government.usgis_nj_transit_gis_top1.get` · `GET /services/NJTransit_Light_Rail/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Simplified line segments of NJ Transit operated light-rail system.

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
  "action": "government.usgis_nj_transit_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Light Rail Stations of NJ Transit (NJ TRANSIT GIS Department)

`government.usgis_nj_transit_gis_top2.get` · `GET /services/NJTransit_Light_Rail_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Light Rail data includes stations for three light rail systems: River Line, Newark City Subway and Hudson-Bergen Light Rail, all serviced by NJTransit.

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
  "action": "government.usgis_nj_transit_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bus Terminals of NJ Transit (NJ TRANSIT GIS Department)

`government.usgis_nj_transit_gis_top3.get` · `GET /services/Bus_Terminals_of_NJ_Transit/FeatureServer/0/query` · passed 3/3 live tests, ~508 ms

List of NJT Bus Terminals and prominent park and rides.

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
  "action": "government.usgis_nj_transit_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NJ TRANSIT GIS Department

`government.usgis_nj_transit_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NJTransit_Light_Rail"` |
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
  "action": "government.usgis_nj_transit_gis_rows.get",
  "inputs": {
    "service": "NJTransit_Light_Rail",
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

