# clevelandgis.org

Public records and map data published by clevelandgis.org in the United States: Cleveland Neighborhoods, Address Points - Cleveland Water Service Area.

- **Category:** government
- **Website:** https://www.clevelandgis.org/arcgis/rest/services
- **API:** https://www.clevelandgis.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by clevelandgis.org

`government.usgis_clevelandgis_services.list` · `GET /services` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clevelandgis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cleveland Neighborhoods (clevelandgis.org)

`government.usgis_clevelandgis_top1.get` · `GET /services/ReferenceLayers/SPA/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Reference boundaries of Cleveland neighborhoods, which are also referred to as Statisical Planning Areas (SPAs)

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
  "action": "government.usgis_clevelandgis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points - Cleveland Water Service Area (clevelandgis.org)

`government.usgis_clevelandgis_top2.get` · `GET /services/ReferenceLayers/CWD_Service_Area_Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Address points within the Cleveland Water Division service area. Maintained by City of Cleveland Department of Public Utilities GIS staff. Cleveland Water Service may not be available to all of these addresses. Call 216-664-2444 x75209 for specific information.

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
  "action": "government.usgis_clevelandgis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clevelandgis.org.

