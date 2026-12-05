# Sussex County Office of GIS

Public records and map data published by Sussex County Office of GIS in the United States: Sussex County Zoning, FEMA Flood Zone 2011, Sussex County Government Services.

- **Category:** government
- **Website:** https://services.arcgis.com/opPd2BqYeMe7vELn/arcgis/rest/services
- **API:** https://services.arcgis.com/opPd2BqYeMe7vELn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sussex County Office of GIS

`government.usgis_sussex_county_services.list` · `GET /services` · passed 3/3 live tests, ~984 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sussex_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sussex County Zoning (Sussex County Office of GIS)

`government.usgis_sussex_county_top1.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~624 ms

To show the municipal zone boundaries within Sussex County. The data can be used in preliminary analysis to determine zoning information for developments, parcels, infrastructure and other features.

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
  "action": "government.usgis_sussex_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Flood Zone 2011 (Sussex County Office of GIS)

`government.usgis_sussex_county_top2.get` · `GET /services/FEMA_Flood_Zone_2011/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

FEMA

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
  "action": "government.usgis_sussex_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sussex County Government Services (Sussex County Office of GIS)

`government.usgis_sussex_county_top3.get` · `GET /services/GovernmentServices2/FeatureServer/0/query` · passed 3/3 live tests, ~266 ms

This map is used to author a map service for the My Government Services application.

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
  "action": "government.usgis_sussex_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sussex County Office of GIS

`government.usgis_sussex_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~94 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning"` |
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
  "action": "government.usgis_sussex_county_rows.get",
  "inputs": {
    "service": "Zoning",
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

