# Snohomish County

Public records and map data published by Snohomish County in the United States: Tax Parcels Cleaned up attributes, SnohomishCountyHazardViewerLayers, HazardViewer2WebLayers.

- **Category:** government
- **Website:** https://services6.arcgis.com/z6WYi9VRHfgwgtyW/arcgis/rest/services
- **API:** https://services6.arcgis.com/z6WYi9VRHfgwgtyW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Snohomish County

`government.usgis_snohomish_coun_services.list` · `GET /services` · passed 3/3 live tests, ~425 ms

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

### SnohomishCountyHazardViewerLayers (Snohomish County)

`government.usgis_snohomish_coun_top2.get` · `GET /services/SnohomishCountyHazardViewerLayers/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Snohomish County Natural Hazard Explorer Application hazard explorer map service.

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

### HazardViewer2WebLayers (Snohomish County)

`government.usgis_snohomish_coun_top3.get` · `GET /services/HazardViewer2WebLayers/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

New or modified data for Hazard Viewer 2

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
  "action": "government.usgis_snohomish_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

