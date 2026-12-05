# Lk Co. Surveyor's office for parcels and point data

Public records and map data published by Lk Co. Surveyor's office for parcels and point data in the United States: Recycling4AGOL, DataMap.

- **Category:** government
- **Website:** https://services3.arcgis.com/uKVv7l4ogd12ByTR/arcgis/rest/services
- **API:** https://services3.arcgis.com/uKVv7l4ogd12ByTR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lk Co. Surveyor's office for parcels …

`government.usgis_lk_surveyor_s_services.list` · `GET /services` · passed 3/3 live tests, ~148 ms

List the map data services published by Lk Co. Surveyor's office for parcels and point data

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lk_surveyor_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Recycling4AGOL (Lk Co. Surveyor's office for parcels and point data)

`government.usgis_lk_surveyor_s_top1.get` · `GET /services/Recycling4AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Recycling Areas for publishing to AGOL.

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
  "action": "government.usgis_lk_surveyor_s_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DataMap (Lk Co. Surveyor's office for parcels and point data)

`government.usgis_lk_surveyor_s_top2.get` · `GET /services/DataMap/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

Data Map is being used in the implementation of EnerGov by Tyler Tech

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
  "action": "government.usgis_lk_surveyor_s_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lk Co. Surveyor's office for parcel…

`government.usgis_lk_surveyor_s_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~141 ms

Get rows from any data layer published by Lk Co. Surveyor's office for parcels and point data

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Recycling4AGOL"` |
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
  "action": "government.usgis_lk_surveyor_s_rows.get",
  "inputs": {
    "service": "Recycling4AGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

