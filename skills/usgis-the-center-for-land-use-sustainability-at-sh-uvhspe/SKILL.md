# The Center for Land Use & Sustainability at Shippensburg University.

Public records and map data published by The Center for Land Use & Sustainability at Shippensburg University. in the United States: Upper Delaware Scenic and Recreational River, PA Historical Markers Categories, Future Road Network in Dillsburg Borough and Carroll Township WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/UVHSpElsHQnwNCps/arcgis/rest/services
- **API:** https://services5.arcgis.com/UVHSpElsHQnwNCps/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Center for Land Use & Sustainabil…

`government.usgis_the_center_for_services.list` · `GET /services` · passed 3/3 live tests, ~1029 ms

List the map data services published by The Center for Land Use & Sustainability at Shippensburg University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_center_for_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PA Historical Markers Categories (The Center for Land Use & Sustainability at…

`government.usgis_the_center_for_top2.get` · `GET /services/PA_Historical_Markers_Categories/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

PA Historical Markers separated into 13 categories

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
  "action": "government.usgis_the_center_for_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Future Road Network in Dillsburg Borough and Carroll Township WFL1 (The Cente…

`government.usgis_the_center_for_top3.get` · `GET /services/Future_Road_Network_in_Dillsburg_Borough_and_Carroll_Township_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

A map of the future road network in Dillsburg Borough and Carroll Township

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
  "action": "government.usgis_the_center_for_top3.get",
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

- `/services/Upper_Delaware_Scenic_and_Recreational_River/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

