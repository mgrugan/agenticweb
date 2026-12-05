# gisportal.fortbendcountytx.gov

Public records and map data published by gisportal.fortbendcountytx.gov in the United States: Address Points Info, FEMA Public, Facilities Public.

- **Category:** government
- **Website:** https://gisportal.fortbendcountytx.gov/arcgis/rest/services
- **API:** https://gisportal.fortbendcountytx.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportal.fortbendcountytx.gov

`government.usgis_gisportal_fort_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_fort_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address Points Info (gisportal.fortbendcountytx.gov)

`government.usgis_gisportal_fort_top1.get` · `GET /services/InteractiveMap/Address_Points_Info/FeatureServer/1/query` · passed 3/3 live tests, ~54 ms

Address Points Info Table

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
  "action": "government.usgis_gisportal_fort_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Public (gisportal.fortbendcountytx.gov)

`government.usgis_gisportal_fort_top2.get` · `GET /services/InteractiveMap/FEMA_Public/FeatureServer/1/query` · passed 3/3 live tests, ~68 ms

FEMA Public, published by gisportal.fortbendcountytx.gov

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
  "action": "government.usgis_gisportal_fort_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Facilities Public (gisportal.fortbendcountytx.gov)

`government.usgis_gisportal_fort_top3.get` · `GET /services/InteractiveMap/Facilities_Public/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Facilities Public, published by gisportal.fortbendcountytx.gov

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
  "action": "government.usgis_gisportal_fort_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal.fortbendcountytx.gov.
Publishes llms.txt.

