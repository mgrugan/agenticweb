# City of Wentzville

Public records and map data published by City of Wentzville in the United States: Wentzville Public Crime Map, Lead Inspection Status Public, Trash Collection Schedule.

- **Category:** government
- **Website:** https://services2.arcgis.com/PhrOBa64VhLxWQwF/arcgis/rest/services
- **API:** https://services2.arcgis.com/PhrOBa64VhLxWQwF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Wentzville

`government.usgis_city_of_wentzv_services.list` · `GET /services` · passed 3/3 live tests, ~671 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_wentzv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lead Inspection Status Public (City of Wentzville)

`government.usgis_city_of_wentzv_top2.get` · `GET /services/Lead_Inspection_Status_Public/FeatureServer/20/query` · passed 3/3 live tests, ~224 ms

This is a web layer showing the most recent status of a Lead Service Line Inventory for the City of Wentzville, Missouri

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
  "action": "government.usgis_city_of_wentzv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trash Collection Schedule (City of Wentzville)

`government.usgis_city_of_wentzv_top3.get` · `GET /services/Trash_Collection_Schedule/FeatureServer/2/query` · passed 3/3 live tests, ~158 ms

Trash Collection Schedule for the City of Wentzville.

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
  "action": "government.usgis_city_of_wentzv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Wentzville_Public_Crime_Map/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

