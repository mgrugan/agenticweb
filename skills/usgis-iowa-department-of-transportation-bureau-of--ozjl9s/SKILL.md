# Iowa Department of Transportation - Bureau of Systems Planning

Public records and map data published by Iowa Department of Transportation - Bureau of Systems Planning in the United States: Asbury Parks and Trails WFL1, SS4A Counties, Maquoketa River Access Segments.

- **Category:** government
- **Website:** https://services2.arcgis.com/ozjL9SyfOUveN2Xq/arcgis/rest/services
- **API:** https://services2.arcgis.com/ozjL9SyfOUveN2Xq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Transportation - B…

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~897 ms

List the map data services published by Iowa Department of Transportation - Bureau of Systems Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Asbury Parks and Trails WFL1 (Iowa Department of Transportation - Bureau of S…

`government.usgis_iowa_departmen_top1.get` · `GET /services/Asbury_Parks_and_Trails_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Map of parks and trails in the city of Asbury, Iowa.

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
  "action": "government.usgis_iowa_departmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Iowa Department of Transportation -…

`government.usgis_iowa_departmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Iowa Department of Transportation - Bureau of Systems Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Asbury_Parks_and_Trails_WFL1"` |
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
  "action": "government.usgis_iowa_departmen_rows.get",
  "inputs": {
    "service": "Asbury_Parks_and_Trails_WFL1",
    "layer": 0,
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

- `/services/SS4A_Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Maquoketa_River_Access_Segments/FeatureServer/0/query`: failed live test: site returned an error

