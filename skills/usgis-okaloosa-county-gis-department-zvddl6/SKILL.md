# Okaloosa County GIS Department

Public records and map data published by Okaloosa County GIS Department in the United States: road names 19 3 25, Wetlands, SewerSystem field inventory.

- **Category:** government
- **Website:** https://services9.arcgis.com/zvdDL6ILvlkPNTg8/arcgis/rest/services
- **API:** https://services9.arcgis.com/zvdDL6ILvlkPNTg8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Okaloosa County GIS Department

`government.usgis_okaloosa_count_services.list` · `GET /services` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_okaloosa_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SewerSystem field inventory (Okaloosa County GIS Department)

`government.usgis_okaloosa_count_top3.get` · `GET /services/SewerSystem_field_inventory_fcddd17341a74954b63297f8fa67c30a/FeatureServer/900209/query` · passed 3/3 live tests, ~161 ms

A service used to collect features in the Sewer System feature service.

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
  "action": "government.usgis_okaloosa_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/road_names_19_3_25/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Wetlands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

