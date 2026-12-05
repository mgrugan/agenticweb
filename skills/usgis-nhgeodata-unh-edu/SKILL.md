# NH GRANIT

Public records and map data published by NH GRANIT in the United States: NH DOT Roads, NH Bathymetry - Lakes (Lines), New Hampshire Conservation/Public Lands.

- **Category:** government
- **Website:** https://nhgeodata.unh.edu/hosting/rest/services
- **API:** https://nhgeodata.unh.edu/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NH GRANIT

`government.usgis_nhgeodata_unh_services.list` · `GET /services` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nhgeodata_unh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NH DOT Roads (NH GRANIT)

`government.usgis_nhgeodata_unh_top1.get` · `GET /services/Hosted/GV_BaseLayers/FeatureServer/0/query` · passed 3/3 live tests, ~54 ms

The data may be used to map the statewide road network, and/or to query for physical and administrative features of individual road segments.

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
  "action": "government.usgis_nhgeodata_unh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NH Bathymetry - Lakes (Lines) (NH GRANIT)

`government.usgis_nhgeodata_unh_top2.get` · `GET /services/Hosted/EDP_Bathymetry_Lakes/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

This dataset was created to calculate lake volume for lake trophic classification and to provide lake stakeholders with a bathymetric map. USE THIS DATA AT YOUR OWN RISK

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
  "action": "government.usgis_nhgeodata_unh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Hampshire Conservation/Public Lands (NH GRANIT)

`government.usgis_nhgeodata_unh_top3.get` · `GET /services/Hosted/EC_Conservation/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

The conservation/public lands layer provides information on land ownership patterns in the state. The boundaries are approximate, and are not meant to represent legal descriptions of the parcels.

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
  "action": "government.usgis_nhgeodata_unh_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://nhgeodata.unh.edu.

