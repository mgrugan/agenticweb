# Office of the Monroe County Surveyor

Public records and map data published by Office of the Monroe County Surveyor in the United States: Monroe County Survey Utility, Monroe County Boundary, Precinct and Primary Election Data 2026 view.

- **Category:** government
- **Website:** https://services1.arcgis.com/nYfGJ9xFTKW6VPqW/arcgis/rest/services
- **API:** https://services1.arcgis.com/nYfGJ9xFTKW6VPqW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Monroe County Survey Utility (Office of the Monroe County Surveyor)

`government.usgis_office_of_the_top1.get` · `GET /services/Monroe_County_Survey_Utility/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

PLSS Monument Records, PLSS Section Lines, Monroe County Line, Civil Divisions (aka Political Townships), Parcels, and other selected layers from the Monroe County GIS that may be helpful to land surveyors.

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
  "action": "government.usgis_office_of_the_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Monroe County Boundary (Office of the Monroe County Surveyor)

`government.usgis_office_of_the_top2.get` · `GET /services/Monroe_County_Boundary/FeatureServer/29/query` · passed 3/3 live tests, ~99 ms

The purpose of this dataset is to show the boundaries of Monroe County, Indiana.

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
  "action": "government.usgis_office_of_the_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precinct and Primary Election Data 2026 view (Office of the Monroe County Sur…

`government.usgis_office_of_the_top3.get` · `GET /services/Precinct_and_Primary_Election_Data_2026_view/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

Voter precincts and primary election data for 2026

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
  "action": "government.usgis_office_of_the_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of the Monroe County Surveyor

`government.usgis_office_of_the_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Monroe_County_Survey_Utility"` |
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
  "action": "government.usgis_office_of_the_rows.get",
  "inputs": {
    "service": "Monroe_County_Survey_Utility",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

