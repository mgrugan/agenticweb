# trust lands administration

Public records and map data published by trust lands administration in the United States: Land Ownership, Cadstre PLSS, Contracts Dev Subdivision Lot.

- **Category:** government
- **Website:** https://gis.trustlands.utah.gov/mapping/rest/services
- **API:** https://gis.trustlands.utah.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by trust lands administration

`government.usgis_gis_trustlands_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_trustlands_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Land Ownership (trust lands administration)

`government.usgis_gis_trustlands_top1.get` · `GET /services/Land_Ownership/FeatureServer/0/query` · passed 3/3 live tests, ~247 ms

This dataset depicts the official State of Utah School and Institutional Trust Lands Administration surface land ownership data.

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
  "action": "government.usgis_gis_trustlands_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cadstre PLSS (trust lands administration)

`government.usgis_gis_trustlands_top2.get` · `GET /services/Cadstre_PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~493 ms

This dataset depicts the cadastre data for the State of Utah and is represented as the version from 2006.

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
  "action": "government.usgis_gis_trustlands_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contracts Dev Subdivision Lot (trust lands administration)

`government.usgis_gis_trustlands_top3.get` · `GET /services/Contracts_Dev_Subdivision_Lot/FeatureServer/0/query` · passed 3/3 live tests, ~1919 ms

This dataset depicts the official State of Utah School and Institutional Trust Lands Administration subdivision lot status.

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
  "action": "government.usgis_gis_trustlands_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by trust lands administration

`government.usgis_gis_trustlands_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Land_Ownership"` |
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
  "action": "government.usgis_gis_trustlands_rows.get",
  "inputs": {
    "service": "Land_Ownership",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.trustlands.utah.gov.

