# Connecticut Department of Agriculture Bureau of Aquaculture

Public records and map data published by Connecticut Department of Agriculture Bureau of Aquaculture in the United States: Merged Bus Transit Network Shapefiles, CT Shellfish Area Classification Line, CTMappingAcreageProject.

- **Category:** government
- **Website:** https://services7.arcgis.com/9fAJJI91yoj2y4Yi/arcgis/rest/services
- **API:** https://services7.arcgis.com/9fAJJI91yoj2y4Yi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Connecticut Department of Agriculture…

`government.usgis_connecticut_de_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

List the map data services published by Connecticut Department of Agriculture Bureau of Aquaculture

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_connecticut_de_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CT Shellfish Area Classification Line (Connecticut Department of Agriculture …

`government.usgis_connecticut_de_top2.get` · `GET /services/ConnecticutShellfishOnline2018Draft/FeatureServer/1/query` · passed 3/3 live tests, ~751 ms

Connecticut Department of Agriculture Bureau of Aquaculture Shellfish Program GIS Data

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
  "action": "government.usgis_connecticut_de_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CTMappingAcreageProject (Connecticut Department of Agriculture Bureau of Aqua…

`government.usgis_connecticut_de_top3.get` · `GET /services/CTMappingAcreageProject/FeatureServer/0/query` · passed 3/3 live tests, ~731 ms

Connecticut Department of Agriculture Bureau of Aquaculture Shellfish Program GIS Data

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
  "action": "government.usgis_connecticut_de_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Merged_Bus_Transit_Network_Shapefiles/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

