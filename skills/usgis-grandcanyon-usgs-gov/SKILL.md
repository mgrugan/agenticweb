# grandcanyon.usgs.gov

Public records and map data published by grandcanyon.usgs.gov in the United States: Colorado River Mile System Features, Grand Canyon River Camps Geomorphic Units and Watershed Map, Grand Canyon Fish Sampling Units.

- **Category:** government
- **Website:** https://grandcanyon.usgs.gov/server/rest/services
- **API:** https://grandcanyon.usgs.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by grandcanyon.usgs.gov

`government.usgis_grandcanyon_us_services.list` · `GET /services` · passed 3/3 live tests, ~548 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_grandcanyon_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colorado River Mile System Features (grandcanyon.usgs.gov)

`government.usgis_grandcanyon_us_top1.get` · `GET /services/BaseLayers/ColoradoRiverMiles/FeatureServer/0/query` · passed 3/3 live tests, ~724 ms

This item contains feature services representing the Colorado River Centerline and Colorado River Mile System that was created to provide a consistent measurement system for all scientific research and monitoring of the Colorado River riparian ecosystem beginning at Glen Canyon Dam near Page, Ariz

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
  "action": "government.usgis_grandcanyon_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Grand Canyon River Camps Geomorphic Units and Watershed Map (grandcanyon.usgs…

`government.usgis_grandcanyon_us_top2.get` · `GET /services/Physical/GrandCanyonCamps_GeomorphUnits_TribWshdsMap/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

This dataset represents 505 campsites along the Colorado River in Grand Canyon with associated debris flow probabilities calculated for approximately a 100-year period (Griffiths and others, 2004) and geomorphic attributes mapped by the USGS Grand Canyon Monitoring and Research Center (GCMRC) (Hadle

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
  "action": "government.usgis_grandcanyon_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Grand Canyon Fish Sampling Units (grandcanyon.usgs.gov)

`government.usgis_grandcanyon_us_top3.get` · `GET /services/Biological/FishSamplingUnits/MapServer/0/query` · passed 3/3 live tests, ~128 ms

The purpose of these data is provide a consistent sampling framework for fish catch information for the Colorado River ecosystem downstream of Glen Canyon Dam, Arizona.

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
  "action": "government.usgis_grandcanyon_us_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://grandcanyon.usgs.gov.

