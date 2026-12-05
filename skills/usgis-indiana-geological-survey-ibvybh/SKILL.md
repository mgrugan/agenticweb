# Indiana Geological Survey

Public records and map data published by Indiana Geological Survey in the United States: EARTHQUAKE EPICENTERS HISTORIC CUSEC, BedrockGeology, Glacial Features of Indiana WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/IbvYBHPoRfsshd4f/arcgis/rest/services
- **API:** https://services5.arcgis.com/IbvYBHPoRfsshd4f/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Indiana Geological Survey

`government.usgis_indiana_geolog_services.list` · `GET /services` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_indiana_geolog_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BedrockGeology (Indiana Geological Survey)

`government.usgis_indiana_geolog_top2.get` · `GET /services/BedrockGeology/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

BEDROCK_GEOL_MM48_IN was created to provide a digital coverage of the bedrock geology of the state of Indiana, suitable for use in a GIS, from a preexisting published paper map (Gray, H.H., Ault, C.H., and Keller, S.J., 1987, Bedrock Geologic Map of Indiana, Indiana Geological Survey Miscellaneous M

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
  "action": "government.usgis_indiana_geolog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Glacial Features of Indiana WFL1 (Indiana Geological Survey)

`government.usgis_indiana_geolog_top3.get` · `GET /services/Glacial_Features_of_Indiana_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Recreation of the Glacial Features web map. Data should be considered final and read-only.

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
  "action": "government.usgis_indiana_geolog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/earthquake_epicenters_historic_cusec/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

