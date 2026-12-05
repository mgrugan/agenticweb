# SCDES

Public records and map data published by SCDES in the United States: Active Mines, CZC Layers, SC Opportunity Zones.

- **Category:** government
- **Website:** https://gis.des.sc.gov/gisserver/rest/services
- **API:** https://gis.des.sc.gov/gisserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SCDES

`government.usgis_gis_des_sc_services.list` · `GET /services` · passed 3/3 live tests, ~386 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_des_sc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Active Mines (SCDES)

`government.usgis_gis_des_sc_top1.get` · `GET /services/lwm/ActiveMinesViewer/MapServer/0/query` · passed 3/3 live tests, ~516 ms

Active Mines, published by SCDES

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
  "action": "government.usgis_gis_des_sc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CZC Layers (SCDES)

`government.usgis_gis_des_sc_top2.get` · `GET /services/OCRM/CZC_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~1562 ms

Digital boundary layer representing 2017–present project submissions. This dataset contains project boundaries for all Coastal Zone Consistency (CZC) applications associated with requests for coverage under the NPDES General Permit for Stormwater Discharges from Construction Activities. The boundari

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
  "action": "government.usgis_gis_des_sc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SC Opportunity Zones (SCDES)

`government.usgis_gis_des_sc_top3.get` · `GET /services/baselayer/EJ/MapServer/1/query` · passed 3/3 live tests, ~1566 ms

This layer contains census tracts in South Carolina, including those designated as Opportunity Zones. To view only the Opportunity Zone tracts, apply a filter to the OPPZONES_2019 field and display records with non-blank values.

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
  "action": "government.usgis_gis_des_sc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.des.sc.gov.

