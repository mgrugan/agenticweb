# La Crosse County HHS and Land Information departments

Public records and map data published by La Crosse County HHS and Land Information departments in the United States: Property Owners with Assessments, LaCrosseCountySchoolBoundaries, LAPC Transportation Infrastructure.

- **Category:** government
- **Website:** https://services.arcgis.com/YTojcvpJ9GpgYxjF/arcgis/rest/services
- **API:** https://services.arcgis.com/YTojcvpJ9GpgYxjF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by La Crosse County HHS and Land Informa…

`government.usgis_la_crosse_coun_services.list` · `GET /services` · passed 3/3 live tests, ~376 ms

List the map data services published by La Crosse County HHS and Land Information departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_la_crosse_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Property Owners with Assessments (La Crosse County HHS and Land Information d…

`government.usgis_la_crosse_coun_top1.get` · `GET /services/Property_Owners_with_Assessments/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

La Crosse County live tax parcel layer created from parcel fabric combined with ownership and assessment data from Landnav tax software. Temporary manually updated version. Base layer is TaxParcels_w_OwnerInfo_11062026. Created 9/25/25 by AWRIGHT, Updated 11/6/26 by AWRIGHT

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
  "action": "government.usgis_la_crosse_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LaCrosseCountySchoolBoundaries (La Crosse County HHS and Land Information dep…

`government.usgis_la_crosse_coun_top2.get` · `GET /services/LaCrosseCountySchoolBoundaries/FeatureServer/1/query` · passed 3/3 live tests, ~178 ms

La Crosse County school district boundaries.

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
  "action": "government.usgis_la_crosse_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LAPC Transportation Infrastructure (La Crosse County HHS and Land Information…

`government.usgis_la_crosse_coun_top3.get` · `GET /services/Sidewalk_Inventory_WFL1/FeatureServer/4/query` · passed 3/3 live tests, ~159 ms

LAPC upload of several data layers used for planning activities related to the Moving Ahead to 2055 Metropolitan Transportation Plan. This dataset was previously named 'Sidewalk Inventory_WFL1'. Renamed to 'LAPC Transportation Infrastructure' for clarity.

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
  "action": "government.usgis_la_crosse_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by La Crosse County HHS and Land Infor…

`government.usgis_la_crosse_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~144 ms

Get rows from any data layer published by La Crosse County HHS and Land Information departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Property_Owners_with_Assessments"` |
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
  "action": "government.usgis_la_crosse_coun_rows.get",
  "inputs": {
    "service": "Property_Owners_with_Assessments",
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

