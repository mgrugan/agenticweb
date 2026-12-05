# maps.co.ramsey.mn.us

Public records and map data published by maps.co.ramsey.mn.us in the United States: Elevations - Elevation Contours.

- **Category:** government
- **Website:** https://maps.co.ramsey.mn.us/arcgis/rest/services
- **API:** https://maps.co.ramsey.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.co.ramsey.mn.us

`government.usgis_maps_ramsey_mn_services.list` · `GET /services` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_ramsey_mn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Elevations - Elevation Contours (maps.co.ramsey.mn.us)

`government.usgis_maps_ramsey_mn_top1.get` · `GET /services/OpenData/OpenData/FeatureServer/1/query` · passed 3/3 live tests, ~191 ms

Ramsey County contour data set is a linear dataset created from Light Detection and Ranging (LiDAR) elevation data for the Twin Cities metropolitan region in east-central Minnesota in Spring and Fall 2011, with some reflights in Spring 2012.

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
  "action": "government.usgis_maps_ramsey_mn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.co.ramsey.mn.us.

