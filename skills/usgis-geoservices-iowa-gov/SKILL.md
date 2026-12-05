# geoservices.iowa.gov

Public records and map data published by geoservices.iowa.gov in the United States: IA County Boundaries (State of Iowa), Local Option Sales Tax Rates (LOST).

- **Category:** government
- **Website:** https://geoservices.iowa.gov/arcgis/rest/services
- **API:** https://geoservices.iowa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geoservices.iowa.gov

`government.usgis_geoservices_io_services.list` · `GET /services` · passed 3/3 live tests, ~485 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geoservices_io_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IA County Boundaries (State of Iowa) (geoservices.iowa.gov)

`government.usgis_geoservices_io_top1.get` · `GET /services/revenue/iowa_counties/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

IA County Boundaries (State of Iowa), published by geoservices.iowa.gov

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
  "action": "government.usgis_geoservices_io_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Local Option Sales Tax Rates (LOST) (geoservices.iowa.gov)

`government.usgis_geoservices_io_top2.get` · `GET /services/revenue/SalesTaxRates/FeatureServer/0/query` · passed 3/3 live tests, ~467 ms

Iowa local option sales tax rate by jurisdiction.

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
  "action": "government.usgis_geoservices_io_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geoservices.iowa.gov.

