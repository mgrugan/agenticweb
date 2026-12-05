# FDOT Transportation Data and Analytics Office (TDA)

Public records and map data published by FDOT Transportation Data and Analytics Office (TDA) in the United States: Permit Office, Florida County Boundaries with FDOT Districts, Interstates TDA.

- **Category:** government
- **Website:** https://services1.arcgis.com/O1JpcwDW8sjYuddV/arcgis/rest/services
- **API:** https://services1.arcgis.com/O1JpcwDW8sjYuddV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FDOT Transportation Data and Analytic…

`government.usgis_fdot_transport_services.list` · `GET /services` · passed 3/3 live tests, ~1219 ms

List the map data services published by FDOT Transportation Data and Analytics Office (TDA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fdot_transport_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Permit Office (FDOT Transportation Data and Analytics Office (TDA))

`government.usgis_fdot_transport_top1.get` · `GET /services/Permit_Office/FeatureServer/1/query` · passed 3/3 live tests, ~69 ms

Fature layer used in the Permit Office web site (embedded) to assist public with locating the current and future locations.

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
  "action": "government.usgis_fdot_transport_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida County Boundaries with FDOT Districts (FDOT Transportation Data and A…

`government.usgis_fdot_transport_top2.get` · `GET /services/Florida_County_Boundaries_with_FDOT_Districts/FeatureServer/7/query` · passed 3/3 live tests, ~67 ms

This dataset contains the county boundaries of the state of Florida with an attribute for the Florida Department of Transportation District.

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
  "action": "government.usgis_fdot_transport_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Interstates TDA (FDOT Transportation Data and Analytics Office (TDA))

`government.usgis_fdot_transport_top3.get` · `GET /services/Interstates_TDA/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

The Interstates feature class shows Florida interstate highways as derived from event mapping Feature 113, characteristic(s) USROUTE and USROUTE2 from the FDOT Roadway Characteristics Inventory data. This data represents the information collected and reported as of the most recent inventory performe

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
  "action": "government.usgis_fdot_transport_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FDOT Transportation Data and Analyt…

`government.usgis_fdot_transport_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by FDOT Transportation Data and Analytics Office (TDA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Permit_Office"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_fdot_transport_rows.get",
  "inputs": {
    "service": "Permit_Office",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

