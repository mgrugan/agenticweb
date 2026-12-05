# maps.clarkcountynv.gov

Public records and map data published by maps.clarkcountynv.gov in the United States: VoteCenterWaitTimes, Parcel Boundaries and Assessments.

- **Category:** government
- **Website:** https://maps.clarkcountynv.gov/arcgis/rest/services
- **API:** https://maps.clarkcountynv.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.clarkcountynv.gov

`government.usgis_maps_clarkcoun_services.list` · `GET /services` · passed 3/3 live tests, ~94 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_clarkcoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VoteCenterWaitTimes (maps.clarkcountynv.gov)

`government.usgis_maps_clarkcoun_top1.get` · `GET /services/Elections/VoteCenterWaitTimes/FeatureServer/2/query` · passed 3/3 live tests, ~1123 ms

Vote Center data for Find My Vote Center Application: 2026 General Election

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
  "action": "government.usgis_maps_clarkcoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Boundaries and Assessments (maps.clarkcountynv.gov)

`government.usgis_maps_clarkcoun_top2.get` · `GET /services/GISMO/AssessorMap/MapServer/0/query` · passed 3/3 live tests, ~89 ms

Parcel boundary features with acreage, parcel type, and tax district attributes for a regional area in southern Nevada.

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
  "action": "government.usgis_maps_clarkcoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.clarkcountynv.gov.

