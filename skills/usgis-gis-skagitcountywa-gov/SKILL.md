# gis.skagitcountywa.gov

Public records and map data published by gis.skagitcountywa.gov in the United States: Crime Related Incidents, TribalAreasForCrimeMap.

- **Category:** government
- **Website:** https://gis.skagitcountywa.gov/arcgis/rest/services
- **API:** https://gis.skagitcountywa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.skagitcountywa.gov

`government.usgis_gis_skagitcoun_services.list` · `GET /services` · passed 3/3 live tests, ~545 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_skagitcoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Crime Related Incidents (gis.skagitcountywa.gov)

`government.usgis_gis_skagitcoun_top1.get` · `GET /services/Sheriff/CrimeRelatedIncidentsForAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~738 ms

Crime-related incident data for Skagit County and surrounding municipalities. Please note that incident locations are approximate positions only and should never be considered as exact.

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
  "action": "government.usgis_gis_skagitcoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TribalAreasForCrimeMap (gis.skagitcountywa.gov)

`government.usgis_gis_skagitcoun_top2.get` · `GET /services/Sheriff/TribalAreasForCrimeMap/MapServer/0/query` · passed 3/3 live tests, ~79 ms

The tribal areas for crime map represent areas which have elected to NOT participate in incident mapping.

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
  "action": "government.usgis_gis_skagitcoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.skagitcountywa.gov.

