# The City of Aurora GIS.

Public records and map data published by The City of Aurora GIS. in the United States: WaterServiceMaterialInventory view, Aurora IL Police Calls For Service, Aurora City Limits.

- **Category:** government
- **Website:** https://services1.arcgis.com/79UxTxnBeBW8JHY4/arcgis/rest/services
- **API:** https://services1.arcgis.com/79UxTxnBeBW8JHY4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### WaterServiceMaterialInventory view (The City of Aurora GIS.)

`government.usgis_the_city_of_au_top1.get` · `GET /services/WaterServiceMaterialInventory_view/FeatureServer/0/query` · passed 3/3 live tests, ~773 ms

Table listing lead replacement data for the city.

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
  "action": "government.usgis_the_city_of_au_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Aurora IL Police Calls For Service (The City of Aurora GIS.)

`government.usgis_the_city_of_au_top2.get` · `GET /services/Aurora_IL_Police_CallsForService_view/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Explore the historical data for dispatched calls for service.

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
  "action": "government.usgis_the_city_of_au_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The City of Aurora GIS

`government.usgis_the_city_of_au_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by The City of Aurora GIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WaterServiceMaterialInventory_view"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_the_city_of_au_rows.get",
  "inputs": {
    "service": "WaterServiceMaterialInventory_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape
- `/services/Aurora_City_Limits/FeatureServer/0/query`: failed live test: site returned an error

