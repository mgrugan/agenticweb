# USGS

Public records and map data published by USGS in the United States: Address Points, Compiled from Opt-In Open Counties, Minnesota, Parcels, Compiled from Opt-In Open Data Counties, Minnesota, Well Information from County Well I….

- **Category:** government
- **Website:** https://enterprise.gisdata.mn.gov/aghost/rest/services
- **API:** https://enterprise.gisdata.mn.gov/aghost/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_enterprise_gis_services.list` · `GET /services` · passed 3/3 live tests, ~416 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_enterprise_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address Points, Compiled from Opt-In Open Counties, Minnesota (USGS)

`government.usgis_enterprise_gis_top1.get` · `GET /services/us_mn_state_mngeo/loc_addresses_open/FeatureServer/0/query` · passed 3/3 live tests, ~455 ms

Address point data has been identified as a foundational data layer for Minnesota and provides benefits for many operational uses. This dataset was developed to enable Minnesota state agency personnel to perform statewide geospatial analysis, research, and mapping for internal purposes. The dataset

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
  "action": "government.usgis_enterprise_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels, Compiled from Opt-In Open Data Counties, Minnesota (USGS)

`government.usgis_enterprise_gis_top2.get` · `GET /services/us_mn_state_mngeo/plan_parcels_open/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Parcel data has been identified as a foundational data layer for Minnesota and provides benefits for many operational uses. This dataset was developed to enable geospatial professionals to perform statewide geospatial analysis, research, and mapping across the state. The dataset provides parcel data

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
  "action": "government.usgis_enterprise_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Well Information from County Well Index for the General Public (USGS)

`government.usgis_enterprise_gis_top3.get` · `GET /services/us_mn_state_health/water_well_information_non_pws/FeatureServer/0/query` · passed 3/3 live tests, ~3507 ms

This dataset was developed with the intention of protecting the drinking water supply. MGS and MDH's Well Management Program protect both public health and groundwater by assuring the proper construction of new wells and borings, and the proper sealing of unused wells and borings. Public water supp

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
  "action": "government.usgis_enterprise_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://enterprise.gisdata.mn.gov.

