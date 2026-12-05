# San Antonio Metropolitan Health District

Public records and map data published by San Antonio Metropolitan Health District in the United States: Addresses, Council Districts, Bexar Zip Codes - Normalized.

- **Category:** government
- **Website:** https://services.arcgis.com/g1fRTDLeMgspWrYp/arcgis/rest/services
- **API:** https://services.arcgis.com/g1fRTDLeMgspWrYp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Antonio Metropolitan Health District

`government.usgis_san_antonio_me_services.list` · `GET /services` · passed 3/3 live tests, ~1244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_antonio_me_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Addresses (San Antonio Metropolitan Health District)

`government.usgis_san_antonio_me_top1.get` · `GET /services/COSA_Address/FeatureServer/15/query` · passed 3/3 live tests, ~94 ms

Addresses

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
  "action": "government.usgis_san_antonio_me_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Council Districts (San Antonio Metropolitan Health District)

`government.usgis_san_antonio_me_top2.get` · `GET /services/CouncilDistricts/FeatureServer/2/query` · passed 3/3 live tests, ~118 ms

The City of San Antonio dataset defines the area of the City Council Districts.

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
  "action": "government.usgis_san_antonio_me_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Antonio Metropolitan Health Dis…

`government.usgis_san_antonio_me_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~89 ms

Get rows from any data layer published by San Antonio Metropolitan Health District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COSA_Address"` |
| `layer` | yes | integer | `15` |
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
  "action": "government.usgis_san_antonio_me_rows.get",
  "inputs": {
    "service": "COSA_Address",
    "layer": 15,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/vBexarCountyZipCodes_EnrichClip/FeatureServer/0/query`: failed live test: site returned an error

