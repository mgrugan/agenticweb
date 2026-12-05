# East Bay Regional Park District

Public records and map data published by East Bay Regional Park District in the United States: EBRPD Lands, KansasCity CN Tour, Newark Community Mapping WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/rmhAJpZ4mGH0eI14/arcgis/rest/services
- **API:** https://services3.arcgis.com/rmhAJpZ4mGH0eI14/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by East Bay Regional Park District

`government.usgis_east_bay_regio_services.list` · `GET /services` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_east_bay_regio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KansasCity CN Tour (East Bay Regional Park District)

`government.usgis_east_bay_regio_top2.get` · `GET /services/KansasCity_CN_Tour/FeatureServer/1/query` · passed 3/3 live tests, ~91 ms

KansasCity_CN_Tour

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
  "action": "government.usgis_east_bay_regio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Newark Community Mapping WFL1 (East Bay Regional Park District)

`government.usgis_east_bay_regio_top3.get` · `GET /services/Newark_Community_Mapping_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

Newark Community Mapping Basemap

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
  "action": "government.usgis_east_bay_regio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/EBRPD_Lands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

