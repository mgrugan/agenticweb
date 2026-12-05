# gisweb.co.aitkin.mn.us

Public records and map data published by gisweb.co.aitkin.mn.us in the United States: Tax Parcels, Aitkin County MN, EMS Boundaries, Aitkin County MN, Road Centerlines, Aitkin County MN.

- **Category:** government
- **Website:** https://gisweb.co.aitkin.mn.us/arcgis/rest/services
- **API:** https://gisweb.co.aitkin.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisweb.co.aitkin.mn.us

`government.usgis_gisweb_aitkin_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_aitkin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcels, Aitkin County MN (gisweb.co.aitkin.mn.us)

`government.usgis_gisweb_aitkin_top1.get` · `GET /services/ParcelTaxData/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

To have a current digital map representing tax parcel boundaries so that county offices, the business community and the public could use current property maps for their daily work and for any future planning and analysis. Dataset is updated daily.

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
  "action": "government.usgis_gisweb_aitkin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EMS Boundaries, Aitkin County MN (gisweb.co.aitkin.mn.us)

`government.usgis_gisweb_aitkin_top2.get` · `GET /services/EMS_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~498 ms

To have a layer representing ambulance service areas to identify which areas an ambulance service responds to. Primarily used for dispatching EMS providers.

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
  "action": "government.usgis_gisweb_aitkin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerlines, Aitkin County MN (gisweb.co.aitkin.mn.us)

`government.usgis_gisweb_aitkin_top3.get` · `GET /services/Road_Centerlines/FeatureServer/0/query` · passed 3/3 live tests, ~440 ms

To have an E-911 road spatial database so that street addresses could be assigned to residences in accordance with E-911.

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
  "action": "government.usgis_gisweb_aitkin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gisweb.co.aitkin.mn.us

`government.usgis_gisweb_aitkin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~703 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelTaxData"` |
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
  "action": "government.usgis_gisweb_aitkin_rows.get",
  "inputs": {
    "service": "ParcelTaxData",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.co.aitkin.mn.us.

