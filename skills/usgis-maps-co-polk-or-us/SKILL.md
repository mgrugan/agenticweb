# maps.co.polk.or.us

Public records and map data published by maps.co.polk.or.us in the United States: Taxlots, City Limits, Precincts.

- **Category:** government
- **Website:** https://maps.co.polk.or.us/arcserv2/rest/services
- **API:** https://maps.co.polk.or.us/arcserv2/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.co.polk.or.us

`government.usgis_maps_polk_or_u_services.list` · `GET /services` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_polk_or_u_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Taxlots (maps.co.polk.or.us)

`government.usgis_maps_polk_or_u_top1.get` · `GET /services/Klop_core/Acct_35/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

A feature layer containing the official, authoritative boundaries of all taxlots in the county.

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
  "action": "government.usgis_maps_polk_or_u_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (maps.co.polk.or.us)

`government.usgis_maps_polk_or_u_top2.get` · `GET /services/Klop_core/City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~1186 ms

City limits are used to identify where county jurisdiction begins and ends.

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
  "action": "government.usgis_maps_polk_or_u_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precincts (maps.co.polk.or.us)

`government.usgis_maps_polk_or_u_top3.get` · `GET /services/Klop_core/Precinct/FeatureServer/0/query` · passed 3/3 live tests, ~687 ms

A feature layer of precincts, including information about state representatives, state senators, US senators, and their respective websites. Accurate as of 2022 redistricting.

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
  "action": "government.usgis_maps_polk_or_u_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.co.polk.or.us.

