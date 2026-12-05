# State of Colorado

Public records and map data published by State of Colorado in the United States: Colorado Public Parcels.

- **Category:** government
- **Website:** https://gis.colorado.gov/public/rest/services
- **API:** https://gis.colorado.gov/public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Colorado

`government.usgis_gis_colorado_services.list` · `GET /services` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_colorado_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colorado Public Parcels (State of Colorado)

`government.usgis_gis_colorado_top1.get` · `GET /services/Address_and_Parcel/Colorado_Public_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

DO NOT ATTEMPT TO DOWNLOAD THIS DATASET (SEE BELOW FOR A WORKING DOWNLOAD LINK). Public Parcels in Colorado. Aggregated by the GIS team at the Colorado Governor's Office of Information Technology. This is a FEATURE SERVICE layer and is meant for viewing at large scales and reviewing data attribution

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
  "action": "government.usgis_gis_colorado_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.colorado.gov.

