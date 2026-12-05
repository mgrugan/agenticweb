# CoA GIS

Public records and map data published by CoA GIS in the United States: Traffic Camera Updates, MF API Map, CoA SS4A Safety Action Plan - KAB Crashes.

- **Category:** government
- **Website:** https://services.arcgis.com/jXi5GuMZwfCYtZP9/arcgis/rest/services
- **API:** https://services.arcgis.com/jXi5GuMZwfCYtZP9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CoA GIS

`government.usgis_coa_gis_jxi5gu_services.list` · `GET /services` · passed 3/3 live tests, ~590 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coa_gis_jxi5gu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MF API Map (CoA GIS)

`government.usgis_coa_gis_jxi5gu_top2.get` · `GET /services/MF_API_Map/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

City of Arlington, Texas Multifamily Annual Property Inspection (API) Map Service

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
  "action": "government.usgis_coa_gis_jxi5gu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CoA SS4A Safety Action Plan - KAB Crashes (CoA GIS)

`government.usgis_coa_gis_jxi5gu_top3.get` · `GET /services/Arlington_KAB_Crashes_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

This layer contains crash data derived from TxDOT CRIS Query for the development for the Arlington SS4A Safety Action Plan. The crash data is for the years 2018-2022. This dataset is used in the web maps, dashboard, and experience builder for the CoA SS4A Safety Action Plan project.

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
  "action": "government.usgis_coa_gis_jxi5gu_top3.get",
  "inputs": {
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

- `/services/Traffic_Camera_Updates/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

