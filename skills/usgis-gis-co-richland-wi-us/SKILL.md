# gis.co.richland.wi.us

Public records and map data published by gis.co.richland.wi.us in the United States: Floodplain Panels (Enterprise Portal), Roads (Enterprise Portal), Quarter-Quarter Sections.

- **Category:** government
- **Website:** https://gis.co.richland.wi.us/arcgis/rest/services
- **API:** https://gis.co.richland.wi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.richland.wi.us

`government.usgis_gis_richland_w_services.list` · `GET /services` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_richland_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Floodplain Panels (Enterprise Portal) (gis.co.richland.wi.us)

`government.usgis_gis_richland_w_top1.get` · `GET /services/RichlandCo_GIS_Floodplain/MapServer/2/query` · passed 3/3 live tests, ~67 ms

Floodplain Panels (Enterprise Portal), published by gis.co.richland.wi.us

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
  "action": "government.usgis_gis_richland_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads (Enterprise Portal) (gis.co.richland.wi.us)

`government.usgis_gis_richland_w_top2.get` · `GET /services/RichlandCo_GIS_Public/MapServer/0/query` · passed 3/3 live tests, ~81 ms

Roads Layer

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
  "action": "government.usgis_gis_richland_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Quarter-Quarter Sections (gis.co.richland.wi.us)

`government.usgis_gis_richland_w_top3.get` · `GET /services/RichlandCo_GIS_PLSS_View/MapServer/0/query` · passed 3/3 live tests, ~74 ms

Richland County Quarter-Quarter Sections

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
  "action": "government.usgis_gis_richland_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.richland.wi.us.

