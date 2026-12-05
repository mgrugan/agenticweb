# gis.mooresvillenc.gov

Public records and map data published by gis.mooresvillenc.gov in the United States: Mooresville Town Limits, Election Wards.

- **Category:** government
- **Website:** https://gis.mooresvillenc.gov/gisadmin/rest/services
- **API:** https://gis.mooresvillenc.gov/gisadmin/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.mooresvillenc.gov

`government.usgis_gis_mooresvill_services.list` · `GET /services` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mooresvill_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mooresville Town Limits (gis.mooresvillenc.gov)

`government.usgis_gis_mooresvill_top1.get` · `GET /services/Planning/MooresvilleTownLimits/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Mooresville Town Limits, published by gis.mooresvillenc.gov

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
  "action": "government.usgis_gis_mooresvill_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Election Wards (gis.mooresvillenc.gov)

`government.usgis_gis_mooresvill_top2.get` · `GET /services/Planning/ElectionWards/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Election Wards, published by gis.mooresvillenc.gov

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
  "action": "government.usgis_gis_mooresvill_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mooresvillenc.gov.

