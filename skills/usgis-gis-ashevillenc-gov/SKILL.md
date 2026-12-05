# City of Asheville

Public records and map data published by City of Asheville in the United States: APD Public Incidents, ART Bus Stops.

- **Category:** government
- **Website:** https://gis.ashevillenc.gov/server/rest/services
- **API:** https://gis.ashevillenc.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Asheville

`government.usgis_gis_ashevillen_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ashevillen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### APD Public Incidents (City of Asheville)

`government.usgis_gis_ashevillen_top1.get` · `GET /services/PublicSafety/APDIncidents/MapServer/3/query` · passed 3/3 live tests, ~60 ms

Provides information about public crime incidents in the City of Asheville.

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
  "action": "government.usgis_gis_ashevillen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ART Bus Stops (City of Asheville)

`government.usgis_gis_ashevillen_top2.get` · `GET /services/Transportation/ARTBusStops/FeatureServer/12/query` · passed 3/3 live tests, ~287 ms

The purpose of the ART Bus Stops is to provide an accurate representation of where ART bus service is provided. This data can be used by residents for planning transit trips. It can be also be used by Transit staff to plan route changes over time to ensure the highest level of customer service. The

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
  "action": "government.usgis_gis_ashevillen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.ashevillenc.gov.

