# gis.louisvilleco.gov

Public records and map data published by gis.louisvilleco.gov in the United States: Marshall Fire Permit Parcels, Address Points.

- **Category:** government
- **Website:** https://gis.louisvilleco.gov/arcgis/rest/services
- **API:** https://gis.louisvilleco.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.louisvilleco.gov

`government.usgis_gis_louisville_services.list` · `GET /services` · passed 3/3 live tests, ~583 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_louisville_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Marshall Fire Permit Parcels (gis.louisvilleco.gov)

`government.usgis_gis_louisville_top1.get` · `GET /services/Fire2021/MarshallFire_PermitParcels/FeatureServer/0/query` · passed 3/3 live tests, ~952 ms

Marshall Fire Permit Parcels, published by gis.louisvilleco.gov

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
  "action": "government.usgis_gis_louisville_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (gis.louisvilleco.gov)

`government.usgis_gis_louisville_top2.get` · `GET /services/AppData/AddressPoint_new/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

A feature service of address points in the City of Louisville, Colorado.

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
  "action": "government.usgis_gis_louisville_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.louisvilleco.gov.

