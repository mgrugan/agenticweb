# dcimapapps.danecounty.gov

Public records and map data published by dcimapapps.danecounty.gov in the United States: City Boundary, Dane County Addresses, Dane Co Owner Addresses.

- **Category:** government
- **Website:** https://dcimapapps.danecounty.gov/arcgissrv/rest/services
- **API:** https://dcimapapps.danecounty.gov/arcgissrv/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by dcimapapps.danecounty.gov

`government.usgis_dcimapapps_dan_services.list` · `GET /services` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dcimapapps_dan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundary (dcimapapps.danecounty.gov)

`government.usgis_dcimapapps_dan_top1.get` · `GET /services/MunicipalBoundaries/MapServer/0/query` · passed 3/3 live tests, ~200 ms

Stoughton, WI City Boundary from Dane County ArcGIS Server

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
  "action": "government.usgis_dcimapapps_dan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dane County Addresses (dcimapapps.danecounty.gov)

`government.usgis_dcimapapps_dan_top2.get` · `GET /services/Addressing/MapServer/0/query` · passed 3/3 live tests, ~91 ms

Dane county address points streamed from Dane County GIS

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
  "action": "government.usgis_dcimapapps_dan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dane Co Owner Addresses (dcimapapps.danecounty.gov)

`government.usgis_dcimapapps_dan_top3.get` · `GET /services/TaxParcels/MapServer/0/query` · passed 3/3 live tests, ~129 ms

Dane Co Parcels for The Village of Belleville from Dane Co ArcGIS Server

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
  "action": "government.usgis_dcimapapps_dan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dcimapapps.danecounty.gov.

