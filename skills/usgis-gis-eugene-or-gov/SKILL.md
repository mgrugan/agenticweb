# gis.eugene-or.gov

Public records and map data published by gis.eugene-or.gov in the United States: Taxlots - Connect to Aerial Maps, Snow Routes.

- **Category:** government
- **Website:** https://gis.eugene-or.gov/arcgis/rest/services
- **API:** https://gis.eugene-or.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.eugene-or.gov

`government.usgis_gis_eugene_or_services.list` · `GET /services` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_eugene_or_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Taxlots - Connect to Aerial Maps (gis.eugene-or.gov)

`government.usgis_gis_eugene_or_top1.get` · `GET /services/PWE/Default/MapServer/0/query` · passed 3/3 live tests, ~628 ms

Taxlots - Connect to Aerial Maps, published by gis.eugene-or.gov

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
  "action": "government.usgis_gis_eugene_or_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.eugene-or.gov.

## Not used

- `/services/PWE/Transportation/MapServer/1/query`: failed live test: site returned an error

