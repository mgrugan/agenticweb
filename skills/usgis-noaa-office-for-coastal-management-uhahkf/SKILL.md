# NOAA Office for Coastal Management

Public records and map data published by NOAA Office for Coastal Management in the United States: FOR101 Tree Identification Project, campus trees, MISC CISMA MAP.

- **Category:** government
- **Website:** https://services.arcgis.com/uHAHKfH1Z5ye1Oe0/arcgis/rest/services
- **API:** https://services.arcgis.com/uHAHKfH1Z5ye1Oe0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NOAA Office for Coastal Management

`government.usgis_noaa_office_fo_services.list` · `GET /services` · passed 3/3 live tests, ~8756 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_noaa_office_fo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MISC CISMA MAP (NOAA Office for Coastal Management)

`government.usgis_noaa_office_fo_top3.get` · `GET /services/MISC_CISMA_MAP/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Michigan Cooperative Invasive Species Management Area map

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
  "action": "government.usgis_noaa_office_fo_top3.get",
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

- `/services/FOR101_Tree_Identification_Project/FeatureServer/0/query`: failed live test: site returned an error
- `/services/campus_trees/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

