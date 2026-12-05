# Southeast Michigan Council of Governments (SEMCOG)

Public records and map data published by Southeast Michigan Council of Governments (SEMCOG) in the United States: Community Boundaries, Building Footprints, Land Use, 2020.

- **Category:** government
- **Website:** https://gis.semcog.org/server/rest/services
- **API:** https://gis.semcog.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southeast Michigan Council of Governm…

`government.usgis_gis_semcog_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

List the map data services published by Southeast Michigan Council of Governments (SEMCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_semcog_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Community Boundaries (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_gis_semcog_top1.get` · `GET /services/Hosted/Community_Boundaries_2017/FeatureServer/56/query` · passed 3/3 live tests, ~387 ms

Used for regional planning and spatial analysis.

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
  "action": "government.usgis_gis_semcog_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Footprints (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_gis_semcog_top2.get` · `GET /services/Hosted/Buildings_2024/FeatureServer/2/query` · passed 3/3 live tests, ~60 ms

The Building Footprints data layer is an inventory of buildings in Southeast Michigan representing both the shape of the building and attributes related to the location, size, and use of the structure. The layer was first developed in 2010 using heads-up digitizing to trace the outlines of buildings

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
  "action": "government.usgis_gis_semcog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Use, 2020 (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_gis_semcog_top3.get` · `GET /services/Hosted/Land_Use_2020/FeatureServer/7/query` · passed 3/3 live tests, ~349 ms

By using this data, you agree to the SEMCOG Copyright License Agreement.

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
  "action": "government.usgis_gis_semcog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.semcog.org.

