# gis-dev.sccmo.org

Public records and map data published by gis-dev.sccmo.org in the United States: SC County Parcels, 10ft Contours (1:4800), Parcel Situs Addresses.

- **Category:** government
- **Website:** https://gis-dev.sccmo.org/scc_gis/rest/services
- **API:** https://gis-dev.sccmo.org/scc_gis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### SC County Parcels (gis-dev.sccmo.org)

`government.usgis_gis_sccmo_top1.get` · `GET /services/appservices/JS_parcel_info/MapServer/0/query` · passed 3/3 live tests, ~322 ms

SC County Parcels, published by gis-dev.sccmo.org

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
  "action": "government.usgis_gis_sccmo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 10ft Contours (1:4800) (gis-dev.sccmo.org)

`government.usgis_gis_sccmo_top2.get` · `GET /services/open_data/Physical_Features/FeatureServer/0/query` · passed 3/3 live tests, ~636 ms

Contains 10ft contours (1:4800) data in St. Charles County, Missouri.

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
  "action": "government.usgis_gis_sccmo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Situs Addresses (gis-dev.sccmo.org)

`government.usgis_gis_sccmo_top3.get` · `GET /services/open_data/Tax_Information_o/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

Contains parcel situs address data for St. Charles County, Missouri.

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
  "action": "government.usgis_gis_sccmo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis-dev.sccmo.org.

## Not used

- `/services`: failed live test: HTTP 403

