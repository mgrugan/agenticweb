# National Park Service

Public records and map data published by National Park Service in the United States: National Park System Trails - PCTA, NPS - Points of Interest (POIs) - Geographic Coordinate System.

- **Category:** government
- **Website:** https://mapservices.nps.gov/arcgis/rest/services
- **API:** https://mapservices.nps.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_mapservices_np_services.list` · `GET /services` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapservices_np_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### National Park System Trails - PCTA (National Park Service)

`government.usgis_mapservices_np_top1.get` · `GET /services/NationalDatasets/NPS_Public_Trails/MapServer/0/query` · passed 3/3 live tests, ~65 ms

NPS trails filtered for units that the PCT crosses.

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
  "action": "government.usgis_mapservices_np_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NPS - Points of Interest (POIs) - Geographic Coordinate System (National Park…

`government.usgis_mapservices_np_top2.get` · `GET /services/NationalDatasets/NPS_Public_POIs_Geographic/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

National Park Service Public Points of Interest in North American 1983 datum (NAD83)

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
  "action": "government.usgis_mapservices_np_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapservices.nps.gov.

