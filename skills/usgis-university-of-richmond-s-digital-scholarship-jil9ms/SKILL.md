# University of Richmond's Digital Scholarship Lab.

Public records and map data published by University of Richmond's Digital Scholarship Lab. in the United States: USA Wildfire Hazard Potential with Demographics, California Fire Perimeters 1878 - 2021, USA Populated Census Blocks.

- **Category:** government
- **Website:** https://services.arcgis.com/jIL9msH9OI208GCb/arcgis/rest/services
- **API:** https://services.arcgis.com/jIL9msH9OI208GCb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Richmond's Digital Scho…

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~4716 ms

List the map data services published by University of Richmond's Digital Scholarship Lab.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USA Wildfire Hazard Potential with Demographics (University of Richmond's Dig…

`government.usgis_university_of_top1.get` · `GET /services/USA_Wildfire_Hazard_Potential/FeatureServer/0/query` · passed 3/3 live tests, ~32 ms

This layer contains wildfire hazard potential (WHP) data for 2020 for the U.S. aggregated from states to block groups and 50 km hex bins then enriched with demographic data. The data is from the USDA Forest Service Fire Modeling Institute and provides an index of WHP at a 270 meter resolution.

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
  "action": "government.usgis_university_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Fire Perimeters 1878 - 2021 (University of Richmond's Digital Scho…

`government.usgis_university_of_top2.get` · `GET /services/California_Fire_Perimeters_1878_2019/FeatureServer/0/query` · passed 3/3 live tests, ~835 ms

This layer contains the fire perimeters from the previous calendar year, and those dating back to 1878, for California. Perimeters are sourced from the Fire and Resource Assessment Program (FRAP) and are updated after the end of each calendar year.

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
  "action": "government.usgis_university_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USA Populated Census Blocks (University of Richmond's Digital Scholarship Lab.)

`government.usgis_university_of_top3.get` · `GET /services/Populated_Blocks_2023/FeatureServer/2/query` · passed 3/3 live tests, ~126 ms

This feature layer shows general locations of population and is used by the Wildfire Aware app.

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
  "action": "government.usgis_university_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by University of Richmond's Digital Sc…

`government.usgis_university_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

Get rows from any data layer published by University of Richmond's Digital Scholarship Lab.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"USA_Wildfire_Hazard_Potential"` |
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
  "action": "government.usgis_university_of_rows.get",
  "inputs": {
    "service": "USA_Wildfire_Hazard_Potential",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

