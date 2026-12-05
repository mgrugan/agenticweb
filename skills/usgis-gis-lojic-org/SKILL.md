# LOJIC

Public records and map data published by LOJIC in the United States: Jefferson County KY Address Points, Louisville KY Metro Council Districts, Louisville Metro Area KY TARC Bus Routes.

- **Category:** government
- **Website:** https://gis.lojic.org/maps/rest/services
- **API:** https://gis.lojic.org/maps/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by LOJIC

`government.usgis_gis_lojic_services.list` · `GET /services` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_lojic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jefferson County KY Address Points (LOJIC)

`government.usgis_gis_lojic_top1.get` · `GET /services/LojicSolutions/OpenDataAddresses/MapServer/0/query` · passed 3/3 live tests, ~1125 ms

The address site was created to track the physical locations of all the address sites within Jefferson County. This feature class gets created from the address.edit_address.addresssite and from Tuesday-Saturday it gets recreated and overlayed with 30 spatial layers to find specific information on t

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
  "action": "government.usgis_gis_lojic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Louisville KY Metro Council Districts (LOJIC)

`government.usgis_gis_lojic_top2.get` · `GET /services/LojicSolutions/OpenDataPolitical/MapServer/0/query` · passed 3/3 live tests, ~1569 ms

Current Louisville Metro Council Districts created from 2020 Census data.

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
  "action": "government.usgis_gis_lojic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Louisville Metro Area KY TARC Bus Routes (LOJIC)

`government.usgis_gis_lojic_top3.get` · `GET /services/LojicSolutions/OpenDataTransportation/MapServer/0/query` · passed 3/3 live tests, ~94 ms

Bus Routes serviced by TARC (Transit Authority of River City) in Jefferson County, Kentucky.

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
  "action": "government.usgis_gis_lojic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.lojic.org.

