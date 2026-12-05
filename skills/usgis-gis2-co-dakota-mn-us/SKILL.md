# gis2.co.dakota.mn.us

Public records and map data published by gis2.co.dakota.mn.us in the United States: Contours 1ft (2011), Dakota County, MN, Dakota County Parks: Park Trails (Spring/Summer/Fall), Sheriff Foreclosure Sales (2025), Dakota County, MN.

- **Category:** government
- **Website:** https://gis2.co.dakota.mn.us/arcgis/rest/services
- **API:** https://gis2.co.dakota.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis2.co.dakota.mn.us

`government.usgis_gis2_dakota_mn_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis2_dakota_mn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Contours 1ft (2011), Dakota County, MN (gis2.co.dakota.mn.us)

`government.usgis_gis2_dakota_mn_top1.get` · `GET /services/DCGIS_OL_Elevation/MapServer/2/query` · passed 3/3 live tests, ~442 ms

1-foot contours from 2011 for Dakota County, MN. This is a feature layer intended to be used via web accessible mapping applications. To download by city, see the description below.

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
  "action": "government.usgis_gis2_dakota_mn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dakota County Parks: Park Trails (Spring/Summer/Fall) (gis2.co.dakota.mn.us)

`government.usgis_gis2_dakota_mn_top2.get` · `GET /services/DCGIS_OL_ParksRecreation/MapServer/0/query` · passed 3/3 live tests, ~1932 ms

County Park Trails (Spring-Summer-Fall) from DCGIS_OL_ParksRecreation.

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
  "action": "government.usgis_gis2_dakota_mn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sheriff Foreclosure Sales (2025), Dakota County, MN (gis2.co.dakota.mn.us)

`government.usgis_gis2_dakota_mn_top3.get` · `GET /services/DCGIS_OL_PropertyInformation/MapServer/0/query` · passed 3/3 live tests, ~503 ms

Sheriff's Foreclosure Sales for 2025 in Dakota County, MN. This is a feature layer intended to be used via web accessible mapping applications. To download the data, see the description below.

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
  "action": "government.usgis_gis2_dakota_mn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis2.co.dakota.mn.us.

