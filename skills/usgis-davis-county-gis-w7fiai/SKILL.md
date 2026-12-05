# Davis County GIS.

Public records and map data published by Davis County GIS. in the United States: Hotels view, Potential Staging Sites, Bridges.

- **Category:** government
- **Website:** https://services6.arcgis.com/W7fIAiDi3rPwiWYN/arcgis/rest/services
- **API:** https://services6.arcgis.com/W7fIAiDi3rPwiWYN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Davis County GIS

`government.usgis_davis_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

List the map data services published by Davis County GIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_davis_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bridges (Davis County GIS.)

`government.usgis_davis_county_g_top3.get` · `GET /services/Bridges/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

Bridges in Davis County, Utah. This layer is a subset of the RoadCenterline layer.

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
  "action": "government.usgis_davis_county_g_top3.get",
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

- `/services/Hotels_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Potential_Staging_Sites/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

