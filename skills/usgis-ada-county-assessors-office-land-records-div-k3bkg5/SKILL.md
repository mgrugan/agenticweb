# Ada County Assessors Office - Land Records Division

Public records and map data published by Ada County Assessors Office - Land Records Division in the United States: Elementary Bus and Non Bus Zones, Jr High Bus and Non Bus Zones, BSD Parcels.

- **Category:** government
- **Website:** https://services3.arcgis.com/k3bkG5oWX3CwrwZp/arcgis/rest/services
- **API:** https://services3.arcgis.com/k3bkG5oWX3CwrwZp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ada County Assessors Office - Land Re…

`government.usgis_ada_county_ass_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

List the map data services published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ada_county_ass_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Elementary Bus and Non Bus Zones (Ada County Assessors Office - Land Records …

`government.usgis_ada_county_ass_top1.get` · `GET /services/Elementary_Bus_and_Non_Bus_Zones/FeatureServer/3/query` · passed 3/3 live tests, ~101 ms

Boise School district Elementary Bus and Non Bus Zones published from the 2023SchoolZonesMap in "C:\ArcGIS_Data\ProProjects\BSDwebmaps\BSDwebmaps.aprx"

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
  "action": "government.usgis_ada_county_ass_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jr High Bus and Non Bus Zones (Ada County Assessors Office - Land Records Div…

`government.usgis_ada_county_ass_top2.get` · `GET /services/Jr_High_Bus_and_Non_Bus_Zones/FeatureServer/9/query` · passed 3/3 live tests, ~97 ms

BSD Jr High Bus Zones published from the 2023SchoolZonesMap in "C:\ArcGIS_Data\ProProjects\BSDwebmaps\BSDwebmaps.aprx"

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
  "action": "government.usgis_ada_county_ass_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BSD Parcels (Ada County Assessors Office - Land Records Division)

`government.usgis_ada_county_ass_top3.get` · `GET /services/BSD_Parcels/FeatureServer/5/query` · passed 3/3 live tests, ~122 ms

Ada County Parcels published from the 2023SchoolZonesMap in "C:\ArcGIS_Data\ProProjects\BSDwebmaps\BSDwebmaps.aprx"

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
  "action": "government.usgis_ada_county_ass_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ada County Assessors Office - Land …

`government.usgis_ada_county_ass_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Elementary_Bus_and_Non_Bus_Zones"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_ada_county_ass_rows.get",
  "inputs": {
    "service": "Elementary_Bus_and_Non_Bus_Zones",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

