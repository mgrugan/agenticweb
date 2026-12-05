# gis.eauclairecounty.gov

Public records and map data published by gis.eauclairecounty.gov in the United States: Cadastral Reference (PLSS), Civil Division, ATV Routes Trails.

- **Category:** government
- **Website:** https://gis.eauclairecounty.gov/agsserver/rest/services
- **API:** https://gis.eauclairecounty.gov/agsserver/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.eauclairecounty.gov

`government.usgis_gis_eauclairec_services.list` · `GET /services` · passed 3/3 live tests, ~421 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_eauclairec_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cadastral Reference (PLSS) (gis.eauclairecounty.gov)

`government.usgis_gis_eauclairec_top1.get` · `GET /services/BaseLayers/PLSS_Cadastral_Reference/FeatureServer/1/query` · passed 3/3 live tests, ~64 ms

A group of Public Land Survey System layers used as the cadastral reference system within Eau Claire county, Wisconsin.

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
  "action": "government.usgis_gis_eauclairec_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Civil Division (gis.eauclairecounty.gov)

`government.usgis_gis_eauclairec_top2.get` · `GET /services/BaseLayers/Civil_Division/FeatureServer/0/query` · passed 3/3 live tests, ~449 ms

The geographic extent of civil divisions within Eau Claire county, Wisconsin. These include towns, cities, and villages.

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
  "action": "government.usgis_gis_eauclairec_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ATV Routes Trails (gis.eauclairecounty.gov)

`government.usgis_gis_eauclairec_top3.get` · `GET /services/BaseLayers/ATV_Routes_and_Trails/FeatureServer/0/query` · passed 3/3 live tests, ~675 ms

Layer showing ATV routes and trails within Eau Claire County, Wisconsin.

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
  "action": "government.usgis_gis_eauclairec_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.eauclairecounty.gov.

