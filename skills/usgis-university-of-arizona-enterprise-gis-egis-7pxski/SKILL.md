# University of Arizona Enterprise GIS (EGIS)

Public records and map data published by University of Arizona Enterprise GIS (EGIS) in the United States: UA Storymap Analysis WFL1, Housing Bed Count, CampusAmenity.

- **Category:** government
- **Website:** https://services9.arcgis.com/7pXSKI7IPfaZORZE/arcgis/rest/services
- **API:** https://services9.arcgis.com/7pXSKI7IPfaZORZE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Arizona Enterprise GIS …

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~160 ms

List the map data services published by University of Arizona Enterprise GIS (EGIS)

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

### UA Storymap Analysis WFL1 (University of Arizona Enterprise GIS (EGIS))

`government.usgis_university_of_top1.get` · `GET /services/UA_Storymap_Analysis_WFL1/FeatureServer/286/query` · passed 3/3 live tests, ~83 ms

UA Storymap Analysis WFL1, published by University of Arizona Enterprise GIS (EGIS)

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

### Housing Bed Count (University of Arizona Enterprise GIS (EGIS))

`government.usgis_university_of_top2.get` · `GET /services/Housing_Bed_Count/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

and select the "ISO 19115-3 XML Schema Implementation" style.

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

### CampusAmenity (University of Arizona Enterprise GIS (EGIS))

`government.usgis_university_of_top3.get` · `GET /services/CampusAmenity/FeatureServer/445/query` · passed 3/3 live tests, ~95 ms

CampusAmenity, published by University of Arizona Enterprise GIS (EGIS)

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

### Get rows from any data layer published by University of Arizona Enterprise GI…

`government.usgis_university_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by University of Arizona Enterprise GIS (EGIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UA_Storymap_Analysis_WFL1"` |
| `layer` | yes | integer | `286` |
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
    "service": "UA_Storymap_Analysis_WFL1",
    "layer": 286,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

