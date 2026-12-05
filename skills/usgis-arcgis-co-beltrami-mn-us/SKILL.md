# City of Bemidji GIS Department

Public records and map data published by City of Bemidji GIS Department in the United States: Bemidji Area Roads, Bemidji City Limits, Bemidji Refuse Routes.

- **Category:** government
- **Website:** https://arcgis.co.beltrami.mn.us/arcgis/rest/services
- **API:** https://arcgis.co.beltrami.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bemidji GIS Department

`government.usgis_arcgis_beltram_services.list` · `GET /services` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_beltram_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bemidji Area Roads (City of Bemidji GIS Department)

`government.usgis_arcgis_beltram_top1.get` · `GET /services/BemidjiOpenData/BemidjiOpenDataTransportation/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Roads in Beltrami County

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
  "action": "government.usgis_arcgis_beltram_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bemidji Refuse Routes (City of Bemidji GIS Department)

`government.usgis_arcgis_beltram_top3.get` · `GET /services/BemidjiUtility/BemidjiRefuseRtes/MapServer/2/query` · passed 3/3 live tests, ~511 ms

Refuse routes for the City of Bemidji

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
  "action": "government.usgis_arcgis_beltram_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.co.beltrami.mn.us.

## Not used

- `/services/BemidjiOpenData/BemidjiOpenDataBoundaries/MapServer/5/query`: failed live test: site returned an error

