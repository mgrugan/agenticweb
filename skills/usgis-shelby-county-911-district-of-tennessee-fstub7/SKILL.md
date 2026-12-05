# Shelby County 911 District of Tennessee

Public records and map data published by Shelby County 911 District of Tennessee in the United States: Site & Structure Address Points, Emergency Service Zones, Road Centerlines.

- **Category:** government
- **Website:** https://services6.arcgis.com/FStub7HlCSCdqoXK/arcgis/rest/services
- **API:** https://services6.arcgis.com/FStub7HlCSCdqoXK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Shelby County 911 District of Tennessee

`government.usgis_shelby_county_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_shelby_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Site & Structure Address Points (Shelby County 911 District of Tennessee)

`government.usgis_shelby_county_top1.get` · `GET /services/OpenDataAddress/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Shelby County Site & Structure Address Points — structure-level address points for emergency response and geocoding.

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
  "action": "government.usgis_shelby_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Emergency Service Zones (Shelby County 911 District of Tennessee)

`government.usgis_shelby_county_top2.get` · `GET /services/OpenDataESN/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

Shelby County Emergency Service Zones — Emergency Service Zones defining police, fire, and medical response.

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
  "action": "government.usgis_shelby_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerlines (Shelby County 911 District of Tennessee)

`government.usgis_shelby_county_top3.get` · `GET /services/OpenDataRoad/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Shelby County Road Centerlines — segment-level road centerlines for emergency response, geocoding, and routing.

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
  "action": "government.usgis_shelby_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Shelby County 911 District of Tenne…

`government.usgis_shelby_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~143 ms

Get rows from any data layer published by Shelby County 911 District of Tennessee

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpenDataAddress"` |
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
  "action": "government.usgis_shelby_county_rows.get",
  "inputs": {
    "service": "OpenDataAddress",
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

