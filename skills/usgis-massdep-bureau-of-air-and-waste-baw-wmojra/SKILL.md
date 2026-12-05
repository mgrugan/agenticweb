# MassDEP Bureau of Air and Waste (BAW)

Public records and map data published by MassDEP Bureau of Air and Waste (BAW) in the United States: Parcels View, Braintree Boundary, Points of Interest.

- **Category:** government
- **Website:** https://services9.arcgis.com/wMoJraMZWuVPEmGK/arcgis/rest/services
- **API:** https://services9.arcgis.com/wMoJraMZWuVPEmGK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MassDEP Bureau of Air and Waste (BAW)

`government.usgis_massdep_bureau_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_massdep_bureau_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels View (MassDEP Bureau of Air and Waste (BAW))

`government.usgis_massdep_bureau_top1.get` · `GET /services/Parcels_View/FeatureServer/5/query` · passed 3/3 live tests, ~115 ms

Tax parcel data for the town of Braintree, MA.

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
  "action": "government.usgis_massdep_bureau_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Braintree Boundary (MassDEP Bureau of Air and Waste (BAW))

`government.usgis_massdep_bureau_top2.get` · `GET /services/Town_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

This datalayer was created for the purposes of providing an up-to-date polygon version of the town boundaries for the 351 communites of the Commonwealth of Massachusetts. The legislative intent for some boundaries could not be mapped. Boundaries where that is true are identified in the attribute inf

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
  "action": "government.usgis_massdep_bureau_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Points of Interest (MassDEP Bureau of Air and Waste (BAW))

`government.usgis_massdep_bureau_top3.get` · `GET /services/Points_of_Interest/FeatureServer/27/query` · passed 3/3 live tests, ~77 ms

This layer shows points of interest in Braintree.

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
  "action": "government.usgis_massdep_bureau_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MassDEP Bureau of Air and Waste (BAW)

`government.usgis_massdep_bureau_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_View"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_massdep_bureau_rows.get",
  "inputs": {
    "service": "Parcels_View",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

