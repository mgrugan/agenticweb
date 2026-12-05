# Metropolitan Council

Public records and map data published by Metropolitan Council in the United States: CountiesAndCTUs, DNR trans state trails minnesota, RegionalBikewaysInventory.

- **Category:** government
- **Website:** https://arcgis.metc.state.mn.us/server/rest/services
- **API:** https://arcgis.metc.state.mn.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Metropolitan Council

`government.usgis_arcgis_metc_st_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_metc_st_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CountiesAndCTUs (Metropolitan Council)

`government.usgis_arcgis_metc_st_top1.get` · `GET /services/GISLibrary/CountiesAndCTUs/FeatureServer/0/query` · passed 3/3 live tests, ~772 ms

Counties and Cities & Townships, Twin Cities Metropolitan Area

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
  "action": "government.usgis_arcgis_metc_st_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNR trans state trails minnesota (Metropolitan Council)

`government.usgis_arcgis_metc_st_top2.get` · `GET /services/GDRS/DNR_trans_state_trails_minnesota/FeatureServer/0/query` · passed 3/3 live tests, ~1332 ms

DNR trans state trails minnesota, published by Metropolitan Council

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
  "action": "government.usgis_arcgis_metc_st_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RegionalBikewaysInventory (Metropolitan Council)

`government.usgis_arcgis_metc_st_top3.get` · `GET /services/GISLibrary/RegionalBikewaysInventory/FeatureServer/0/query` · passed 3/3 live tests, ~1633 ms

Regional Bikeways System Inventory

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
  "action": "government.usgis_arcgis_metc_st_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.metc.state.mn.us.

