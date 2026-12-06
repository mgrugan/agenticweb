# State of Utah Open Data Catalog

Public records and map data published by State of Utah Open Data Catalog in the United States: SMBP Lending Libraries WFL1, Garcia Byrne 2020 Utah Medical Cannabis Pharmacies, 1898 Salt Lake City Utah City Blocks.

- **Category:** government
- **Website:** https://services.arcgis.com/GL0fWlNkwysZaKeV/arcgis/rest/services
- **API:** https://services.arcgis.com/GL0fWlNkwysZaKeV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### SMBP Lending Libraries WFL1 (State of Utah Open Data Catalog)

`government.usgis_state_of_utah_top1.get` · `GET /services/SMBP_Lending_Libraries_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

SMBP Lending Libraries WFL1, published by State of Utah Open Data Catalog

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
  "action": "government.usgis_state_of_utah_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 1898 Salt Lake City Utah City Blocks (State of Utah Open Data Catalog)

`government.usgis_state_of_utah_top3.get` · `GET /services/1898_Salt_Lake_City_Utah_City_Blocks/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Digitized city blocks from 1898 for fire insurance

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
  "action": "government.usgis_state_of_utah_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Utah Open Data Catalog

`government.usgis_state_of_utah_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SMBP_Lending_Libraries_WFL1"` |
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
  "action": "government.usgis_state_of_utah_rows.get",
  "inputs": {
    "service": "SMBP_Lending_Libraries_WFL1",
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

## Not used

- `/services`: failed live test: timeout
- `/services/Utah_Licensed_Medical_Cannabis_Pharmacies/FeatureServer/0/query`: failed live test: site returned an error

