# gispublicweb.provo.gov

Public records and map data published by gispublicweb.provo.gov in the United States: Parcel.

- **Category:** government
- **Website:** https://gispublicweb.provo.gov/arcgis/rest/services
- **API:** https://gispublicweb.provo.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gispublicweb.provo.gov

`government.usgis_gispublicweb_p_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gispublicweb_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel (gispublicweb.provo.gov)

`government.usgis_gispublicweb_p_top1.get` · `GET /services/Parcel/FeatureServer/0/query` · passed 3/3 live tests, ~809 ms

Parcel, published by gispublicweb.provo.gov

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
  "action": "government.usgis_gispublicweb_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gispublicweb.provo.gov

`government.usgis_gispublicweb_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_gispublicweb_p_rows.get",
  "inputs": {
    "service": "Parcel",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gispublicweb.provo.gov.

