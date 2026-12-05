# Unknown origin. Likely from SC Department of Natural Resources.

Public records and map data published by Unknown origin. Likely from SC Department of Natural Resources. in the United States: Opportunity Zones 2026 Preliminary Eligibility WFL1, South Carolina County Boundaries, tracts.

- **Category:** government
- **Website:** https://services7.arcgis.com/OXA0l385Gi2w8DTl/arcgis/rest/services
- **API:** https://services7.arcgis.com/OXA0l385Gi2w8DTl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Unknown origin. Likely from SC Depart…

`government.usgis_unknown_origin_services.list` · `GET /services` · passed 3/3 live tests, ~177 ms

List the map data services published by Unknown origin. Likely from SC Department of Natural Resources.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_unknown_origin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Opportunity Zones 2026 Preliminary Eligibility WFL1 (Unknown origin. Likely f…

`government.usgis_unknown_origin_top1.get` · `GET /services/Opportunity_Zones__2026____Preliminary_Eligibility_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Eligible tracts (rural and non-rural), urban areas, county seats, LocateSC sites. These are preliminary estimates using an interpretation of the OBBBA's low-income community criteria. MSAs were used as the basis for "metropolitan areas". Actual eligibility may change in the coming weeks with new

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
  "action": "government.usgis_unknown_origin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### South Carolina County Boundaries (Unknown origin. Likely from SC Department o…

`government.usgis_unknown_origin_top2.get` · `GET /services/South_Carolina_County_Boundaries/FeatureServer/13/query` · passed 3/3 live tests, ~104 ms

Polygon boundaries at a relatively small scale but not as intricate or precise as the County detailed layer. Should typically only be used when mapping data...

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
  "action": "government.usgis_unknown_origin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tracts (Unknown origin. Likely from SC Department of Natural Resources.)

`government.usgis_unknown_origin_top3.get` · `GET /services/tracts/FeatureServer/0/query` · passed 3/3 live tests, ~284 ms

Census Tracts with Opportunity Zone Fields and Data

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
  "action": "government.usgis_unknown_origin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Unknown origin. Likely from SC Depa…

`government.usgis_unknown_origin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

Get rows from any data layer published by Unknown origin. Likely from SC Department of Natural Resources.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Opportunity_Zones__2026____Preliminary_Eligibility_WFL1"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_unknown_origin_rows.get",
  "inputs": {
    "service": "Opportunity_Zones__2026____Preliminary_Eligibility_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

