# Broward County BMSD PRD EPGMD

Public records and map data published by Broward County BMSD PRD EPGMD in the United States: Election Geography, Voting Locations and Wait Times, Broward County Infrastructure and Assets.

- **Category:** government
- **Website:** https://services.arcgis.com/JMAJrTsHNLrSsWf5/arcgis/rest/services
- **API:** https://services.arcgis.com/JMAJrTsHNLrSsWf5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Broward County BMSD PRD EPGMD

`government.usgis_broward_county_services.list` · `GET /services` · passed 3/3 live tests, ~1443 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_broward_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Election Geography (Broward County BMSD PRD EPGMD)

`government.usgis_broward_county_top1.get` · `GET /services/ElectionGeography_public_25135677cecf426483e4c6d93e58db0a/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

A public election geography service containing voting locations, precincts, electoral districts, and voting wait time information for community access.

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
  "action": "government.usgis_broward_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voting Locations and Wait Times (Broward County BMSD PRD EPGMD)

`government.usgis_broward_county_top2.get` · `GET /services/VotingLocations_currentwait_25135677cecf426483e4c6d93e58db0a/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

A voting location layer with current wait times and operational details for polling places, voting centers, and ballot drop boxes.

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
  "action": "government.usgis_broward_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Broward County Infrastructure and Assets (Broward County BMSD PRD EPGMD)

`government.usgis_broward_county_top3.get` · `GET /services/Infrastructure_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~87 ms

Broward County infrastructure, utility, transportation, port, and bathymetry layers for mapping and operational reference across county assets.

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
  "action": "government.usgis_broward_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Broward County BMSD PRD EPGMD

`government.usgis_broward_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElectionGeography_public_25135677cecf426483e4c6d93e58db0a"` |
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
  "action": "government.usgis_broward_county_rows.get",
  "inputs": {
    "service": "ElectionGeography_public_25135677cecf426483e4c6d93e58db0a",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

