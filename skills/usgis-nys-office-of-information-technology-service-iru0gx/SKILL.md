# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: SH Trailheads and Trails View, ScenicHudson ParkBoundaries view, SH Park Structures View.

- **Category:** government
- **Website:** https://services2.arcgis.com/Iru0GxDFgGL6jQqp/arcgis/rest/services
- **API:** https://services2.arcgis.com/Iru0GxDFgGL6jQqp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~308 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SH Trailheads and Trails View (NYS Office of Information Technology Services …

`government.usgis_nys_office_of_top1.get` · `GET /services/SH_Trailheads_and_Trails_view/FeatureServer/1/query` · passed 3/3 live tests, ~166 ms

Trailheads and trails managed by Scenic Hudson Parks and Maintenance. This data is for trail maintenance, emergency plan development, map creation and other purposes. Data collected and used by Scenic Hudson.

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
  "action": "government.usgis_nys_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ScenicHudson ParkBoundaries view (NYS Office of Information Technology Servic…

`government.usgis_nys_office_of_top2.get` · `GET /services/ScenicHudson_ParkBoundaries_view/FeatureServer/1/query` · passed 3/3 live tests, ~164 ms

Park boundaries compiled 08/16/2023 to include public preserves for digital parks map. Includes some adjacent properties not owned by Scenic Hudson, but included for trail mapping reasons. E.g., Franny Reese State Park, Snake Hill, Ramshorn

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
  "action": "government.usgis_nys_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SH Park Structures View (NYS Office of Information Technology Services GIS Pr…

`government.usgis_nys_office_of_top3.get` · `GET /services/SH_Park_Structures_view/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Structures in Scenic Hudson Parks that are managed by Scenic Hudson Parks and Maintenance. This data is for trail maintenance, emergency plan development, map creation and other purposes. Data collected and used by Scenic Hudson.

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
  "action": "government.usgis_nys_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Office of Information Technolog…

`government.usgis_nys_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

Get rows from any data layer published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SH_Trailheads_and_Trails_view"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_nys_office_of_rows.get",
  "inputs": {
    "service": "SH_Trailheads_and_Trails_view",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

