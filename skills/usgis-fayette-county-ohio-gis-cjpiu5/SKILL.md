# Fayette County Ohio GIS

Public records and map data published by Fayette County Ohio GIS in the United States: Fayette County Ohio GIS Zoning, Fayette County Ohio GIS Addresses Location Based Response System (LBRS), Fayette County Ohio GIS Political Boundaries.

- **Category:** government
- **Website:** https://services8.arcgis.com/CJpiu5T88EYxY793/arcgis/rest/services
- **API:** https://services8.arcgis.com/CJpiu5T88EYxY793/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fayette County Ohio GIS

`government.usgis_fayette_county_services.list` · `GET /services` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fayette_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fayette County Ohio GIS Zoning (Fayette County Ohio GIS)

`government.usgis_fayette_county_top1.get` · `GET /services/Fayette_County_Ohio_GIS_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Fayette County Ohio GIS Zoning. The information provided is for reference only and subject to independent verification. User assumes all responsibility for its use.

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
  "action": "government.usgis_fayette_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fayette County Ohio GIS Addresses Location Based Response System (LBRS) (Faye…

`government.usgis_fayette_county_top2.get` · `GET /services/Fayette_County_Ohio_GIS_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Fayette County Ohio GIS Addresses Location Based Response System (LBRS). The information provided is for reference only and subject to independent verification. Fayette County Ohio GIS is the source. Email GIS Director scott.cormany@fayette-co-oh.com for more information.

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
  "action": "government.usgis_fayette_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fayette County Ohio GIS Political Boundaries (Fayette County Ohio GIS)

`government.usgis_fayette_county_top3.get` · `GET /services/Fayette_County_Ohio_GIS_Political_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Fayette County Ohio GIS Political Boundaries. The information provided is for reference only and subject to independent verification. User assumes all responsibility for its use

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
  "action": "government.usgis_fayette_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Fayette County Ohio GIS

`government.usgis_fayette_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fayette_County_Ohio_GIS_Zoning"` |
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
  "action": "government.usgis_fayette_county_rows.get",
  "inputs": {
    "service": "Fayette_County_Ohio_GIS_Zoning",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

