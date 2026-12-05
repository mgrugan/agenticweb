# Mississippi Forestry Commission

Public records and map data published by Mississippi Forestry Commission in the United States: 2025 MS Forest Products Companies, Mississippi Forest Industry Directory view, MS 16th Section Lands 2021.

- **Category:** government
- **Website:** https://services5.arcgis.com/hE6urTTXj32LRUqx/arcgis/rest/services
- **API:** https://services5.arcgis.com/hE6urTTXj32LRUqx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mississippi Forestry Commission

`government.usgis_mississippi_fo_services.list` · `GET /services` · passed 3/3 live tests, ~274 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mississippi_fo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2025 MS Forest Products Companies (Mississippi Forestry Commission)

`government.usgis_mississippi_fo_top1.get` · `GET /services/2025_MS_Forest_Products_Companies/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

This dataset contains a list of forest product mills in Mississippi, derived from annual surveys conducted by USDA FIA field staff. The survey collects updated information on active mills across the state. To ensure accuracy, the data was further processed and validated by the GIS department’s data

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
  "action": "government.usgis_mississippi_fo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mississippi Forest Industry Directory view (Mississippi Forestry Commission)

`government.usgis_mississippi_fo_top2.get` · `GET /services/Mississippi_Forest_Industry_Directory_view/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

The Mississippi Forest Industry Directory highlights spatial information regarding timber mills and forest products within Mississippi. The directory was last updated in March of 2024, drawing from field visits conducted by the Mississippi Forestry Commission, and supplemented by the USDA Forest Inv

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
  "action": "government.usgis_mississippi_fo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mississippi Forestry Commission

`government.usgis_mississippi_fo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~595 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2025_MS_Forest_Products_Companies"` |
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
  "action": "government.usgis_mississippi_fo_rows.get",
  "inputs": {
    "service": "2025_MS_Forest_Products_Companies",
    "layer": 0,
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

- `/services/MS_16th_Section_Lands_2021/FeatureServer/0/query`: failed live test: site returned an error

