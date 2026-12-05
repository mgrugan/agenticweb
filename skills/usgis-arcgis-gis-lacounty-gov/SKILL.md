# Los Angeles County Department of Regional Planning

Public records and map data published by Los Angeles County Department of Regional Planning in the United States: Supervisorial Districts (2011), Agricultural Resource Area (ARA).

- **Category:** government
- **Website:** https://arcgis.gis.lacounty.gov/arcgis/rest/services
- **API:** https://arcgis.gis.lacounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Los Angeles County Department of Regi…

`government.usgis_arcgis_gis_lac_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

List the map data services published by Los Angeles County Department of Regional Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_gis_lac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Supervisorial Districts (2011) (Los Angeles County Department of Regional Pla…

`government.usgis_arcgis_gis_lac_top1.get` · `GET /services/LACounty_Dynamic/Political_Boundaries/MapServer/27/query` · passed 3/3 live tests, ~115 ms

LA County Supervisorial District Boundaries (2011)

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
  "action": "government.usgis_arcgis_gis_lac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Agricultural Resource Area (ARA) (Los Angeles County Department of Regional P…

`government.usgis_arcgis_gis_lac_top2.get` · `GET /services/DRP/Open_Data/MapServer/43/query` · passed 3/3 live tests, ~140 ms

Agricultural Resource Areas were introduced with the Antelope Valley Area Plan (adopted 6/16/15) to preserve agricultural activities and encourage low-density development in the UNINCORPORATED Antelope Valley.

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
  "action": "government.usgis_arcgis_gis_lac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.gis.lacounty.gov.

