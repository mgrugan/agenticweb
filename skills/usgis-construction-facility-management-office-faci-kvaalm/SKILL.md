# Construction & Facility Management Office: Facilities GIS Section

Public records and map data published by Construction & Facility Management Office: Facilities GIS Section in the United States: VIEW ONLY Land Management Feature Layer, Parking, Buildings.

- **Category:** government
- **Website:** https://services2.arcgis.com/kvaALmlpNtqlsVfa/arcgis/rest/services
- **API:** https://services2.arcgis.com/kvaALmlpNtqlsVfa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Construction & Facility Management Of…

`government.usgis_construction_f_services.list` · `GET /services` · passed 3/3 live tests, ~390 ms

List the map data services published by Construction & Facility Management Office: Facilities GIS Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_construction_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parking (Construction & Facility Management Office: Facilities GIS Section)

`government.usgis_construction_f_top2.get` · `GET /services/Parking/FeatureServer/57/query` · passed 3/3 live tests, ~242 ms

Parking areas on MIARNG installations.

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
  "action": "government.usgis_construction_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Buildings (Construction & Facility Management Office: Facilities GIS Section)

`government.usgis_construction_f_top3.get` · `GET /services/Buildings/FeatureServer/59/query` · passed 3/3 live tests, ~178 ms

Building footprints found on MIARNG installations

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
  "action": "government.usgis_construction_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/VIEW_ONLY_Land_Management_Feature_Layer/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

