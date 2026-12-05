# City of Phoenix Parks and Recreation Department

Public records and map data published by City of Phoenix Parks and Recreation Department in the United States: CMPR Descriptions Feature, CMPR Values Feature, ParksOpenData.

- **Category:** government
- **Website:** https://services.arcgis.com/cfKakmeHE95cgeEK/arcgis/rest/services
- **API:** https://services.arcgis.com/cfKakmeHE95cgeEK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Phoenix Parks and Recreation …

`government.usgis_city_of_phoeni_services.list` · `GET /services` · passed 3/3 live tests, ~286 ms

List the map data services published by City of Phoenix Parks and Recreation Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_phoeni_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ParksOpenData (City of Phoenix Parks and Recreation Department)

`government.usgis_city_of_phoeni_top3.get` · `GET /services/ParksOpenData/FeatureServer/13/query` · passed 3/3 live tests, ~119 ms

Parks Open Data to be used in the Mapping Open Data site.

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
  "action": "government.usgis_city_of_phoeni_top3.get",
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

- `/services/CMPD_Descriptions1_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CMPD_Values1_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

