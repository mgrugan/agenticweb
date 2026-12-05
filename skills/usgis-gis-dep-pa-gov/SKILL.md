# gis.dep.pa.gov

Public records and map data published by gis.dep.pa.gov in the United States: Environmental Justice Areas - EJ Designated Census Block Groups 2015, DEP Regions, DEP Offices.

- **Category:** government
- **Website:** https://gis.dep.pa.gov/depgisprd/rest/services
- **API:** https://gis.dep.pa.gov/depgisprd/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dep.pa.gov

`government.usgis_gis_dep_pa_services.list` · `GET /services` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dep_pa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Environmental Justice Areas - EJ Designated Census Block Groups 2015 (gis.dep…

`government.usgis_gis_dep_pa_top1.get` · `GET /services/EJ/EJA/MapServer/0/query` · passed 3/3 live tests, ~182 ms

This layer identifies 2015 Pennsylvania Census Block Groups which meet the PADEP definition for Environmental Justice Areas by having a poverty rate of 20% or greater or a non-white population of 30% or greater.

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
  "action": "government.usgis_gis_dep_pa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DEP Regions (gis.dep.pa.gov)

`government.usgis_gis_dep_pa_top2.get` · `GET /services/DepBaseLayers/DEP_REGIONS/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Spatially displays the six regions of Pennsylvania Department of Environmental Protection: Northeast, Northcentral, Northwest, Southeast, Southcentral, Southwest.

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
  "action": "government.usgis_gis_dep_pa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DEP Offices (gis.dep.pa.gov)

`government.usgis_gis_dep_pa_top3.get` · `GET /services/DepBaseLayers/DEP_OFFICES/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Dataset containing the locations of DEP offices throughout the Commonwealth of Pennsylvania. DEP's Regional Offices are responsible for implementing department programs through permitting, inspection, enforcement, and other field services. Staff in the regional offices provide assistance to the publ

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
  "action": "government.usgis_gis_dep_pa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dep.pa.gov.

