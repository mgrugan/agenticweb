# gis.indy.gov

Public records and map data published by gis.indy.gov in the United States: Parcels, Flood Plain, Parcels w/ Owner Information & Assessed Values.

- **Category:** government
- **Website:** https://gis.indy.gov/server/rest/services
- **API:** https://gis.indy.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.indy.gov

`government.usgis_gis_indy_services.list` · `GET /services` · passed 3/3 live tests, ~395 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_indy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (gis.indy.gov)

`government.usgis_gis_indy_top1.get` · `GET /services/Accela/AGIS_INDIANAPOLIS/MapServer/0/query` · passed 3/3 live tests, ~125 ms

Parcel boundaries in Indianapolis and Marion County, Indiana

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
  "action": "government.usgis_gis_indy_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels w/ Owner Information & Assessed Values (gis.indy.gov)

`government.usgis_gis_indy_top3.get` · `GET /services/MapIndy/MapIndyProperty/MapServer/0/query` · passed 3/3 live tests, ~86 ms

Polygon file representing parcel boundaries in Indianapolis and Marion County, Indiana with address attributes, owner information and assessed values. This data is updated nightly from IndyGIS Parcels and Marion County Assessor's Office information.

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
  "action": "government.usgis_gis_indy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.indy.gov.

## Not used

- `/services/OpenData/OpenData_PlanningZoning/MapServer/0/query`: failed live test: site returned an error

