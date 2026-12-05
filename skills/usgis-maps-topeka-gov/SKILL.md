# City of Topeka

Public records and map data published by City of Topeka in the United States: Neighborhood Improvement Areas.

- **Category:** government
- **Website:** https://maps.topeka.gov/arcgis/rest/services
- **API:** https://maps.topeka.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Topeka

`government.usgis_maps_topeka_services.list` · `GET /services` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_topeka_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Neighborhood Improvement Areas (City of Topeka)

`government.usgis_maps_topeka_top1.get` · `GET /services/OpenData/Open_Data_Base_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Neighborhood Improvement Areas of Topeka, KS.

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
  "action": "government.usgis_maps_topeka_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.topeka.gov.

