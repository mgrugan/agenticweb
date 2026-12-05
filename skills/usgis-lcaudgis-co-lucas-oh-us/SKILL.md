# lcaudgis.co.lucas.oh.us

Public records and map data published by lcaudgis.co.lucas.oh.us in the United States: Auditor GIS Layers hosted, School District Layers Archive, Lucas County Fire Stations.

- **Category:** government
- **Website:** https://lcaudgis.co.lucas.oh.us/gisaudserver/rest/services
- **API:** https://lcaudgis.co.lucas.oh.us/gisaudserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by lcaudgis.co.lucas.oh.us

`government.usgis_lcaudgis_lucas_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lcaudgis_lucas_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Auditor GIS Layers hosted (lcaudgis.co.lucas.oh.us)

`government.usgis_lcaudgis_lucas_top1.get` · `GET /services/Hosted/Auditor_GIS_Layers_hosted_view/FeatureServer/0/query` · passed 3/3 live tests, ~50 ms

The contents here are displayed in the AREIS County Map as Auditor GIS Layers.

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
  "action": "government.usgis_lcaudgis_lucas_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School District Layers Archive (lcaudgis.co.lucas.oh.us)

`government.usgis_lcaudgis_lucas_top2.get` · `GET /services/Hosted/School_District_Layers_Archive_VIew/FeatureServer/6/query` · passed 3/3 live tests, ~566 ms

Archived School District Layers ranging from 2013 to present. Years that had a school district boundary change or name change are included.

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
  "action": "government.usgis_lcaudgis_lucas_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lucas County Fire Stations (lcaudgis.co.lucas.oh.us)

`government.usgis_lcaudgis_lucas_top3.get` · `GET /services/Hosted/Lucas_County_Fire_Stations_view/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Pinned locations off all Fire Stations within Lucas County.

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
  "action": "government.usgis_lcaudgis_lucas_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://lcaudgis.co.lucas.oh.us.

