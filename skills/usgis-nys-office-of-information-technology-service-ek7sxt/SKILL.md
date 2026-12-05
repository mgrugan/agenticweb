# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: counties shoreline, PHC CertifiedCommunities 20240207, New York City feature.

- **Category:** government
- **Website:** https://services8.arcgis.com/ek7Sxtay3Z4WZWvk/arcgis/rest/services
- **API:** https://services8.arcgis.com/ek7Sxtay3Z4WZWvk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~317 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PHC CertifiedCommunities 20240207 (NYS Office of Information Technology Servi…

`government.usgis_nys_office_of_top2.get` · `GET /services/PHC_CertifiedCommunities_20240207/FeatureServer/16/query` · passed 3/3 live tests, ~137 ms

PHC CertifiedCommunities 20240207, published by NYS Office of Information Technology Services GIS Program Office (GPO)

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
  "action": "government.usgis_nys_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New York City feature (NYS Office of Information Technology Services GIS Prog…

`government.usgis_nys_office_of_top3.get` · `GET /services/New_York_City_feature/FeatureServer/355/query` · passed 3/3 live tests, ~82 ms

New York City municipal boundary (includes all five boroughs), with link to ZoLa website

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
  "action": "government.usgis_nys_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/counties_shoreline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

