# Snohomish County WA GIS

Public records and map data published by Snohomish County WA GIS in the United States: Developer Activity, Assessor Parcels (clipped to Arlington).

- **Category:** government
- **Website:** https://services3.arcgis.com/nPsPH23NWoWmXQgb/arcgis/rest/services
- **API:** https://services3.arcgis.com/nPsPH23NWoWmXQgb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Snohomish County WA GIS

`government.usgis_snohomish_coun_services.list` · `GET /services` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_snohomish_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Developer Activity (Snohomish County WA GIS)

`government.usgis_snohomish_coun_top1.get` · `GET /services/Developer_Activity___AGOL/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

Arlington area developer activity as provided by Community and Economic Development (CED) Department. Updated Nov 2026.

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
  "action": "government.usgis_snohomish_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Assessor Parcels (clipped to Arlington) (Snohomish County WA GIS)

`government.usgis_snohomish_coun_top2.get` · `GET /services/Assessor_Parcels_AGO/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

County Assessor parcels clipped to the Arlington area. Data is updated about 4 times a year. Published 2/9/2024.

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
  "action": "government.usgis_snohomish_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Snohomish County WA GIS

`government.usgis_snohomish_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Developer_Activity___AGOL"` |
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
  "action": "government.usgis_snohomish_coun_rows.get",
  "inputs": {
    "service": "Developer_Activity___AGOL",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

