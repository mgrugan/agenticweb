# gis1.georgetowncountysc.org

Public records and map data published by gis1.georgetowncountysc.org in the United States: Road Centerline, Zoning Splits, Neighborhoods.

- **Category:** government
- **Website:** https://gis1.georgetowncountysc.org/portal/rest/services
- **API:** https://gis1.georgetowncountysc.org/portal/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis1.georgetowncountysc.org

`government.usgis_gis1_georgetow_services.list` · `GET /services` · passed 3/3 live tests, ~729 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis1_georgetow_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Centerline (gis1.georgetowncountysc.org)

`government.usgis_gis1_georgetow_top1.get` · `GET /services/GCGIS_Addressing/FeatureServer/0/query` · passed 3/3 live tests, ~746 ms

Official Georgetown County road centerline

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
  "action": "government.usgis_gis1_georgetow_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Splits (gis1.georgetowncountysc.org)

`government.usgis_gis1_georgetow_top2.get` · `GET /services/GCGIS_OpenData/FeatureServer/1/query` · passed 3/3 live tests, ~86 ms

Parcels containing multiple zoning districts within a single tax parcel.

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
  "action": "government.usgis_gis1_georgetow_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhoods (gis1.georgetowncountysc.org)

`government.usgis_gis1_georgetow_top3.get` · `GET /services/GCGIS_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Neighborhood and subdivision boundaries within Georgetown County, South Carolina.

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
  "action": "government.usgis_gis1_georgetow_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis1.georgetowncountysc.org

`government.usgis_gis1_georgetow_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~586 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GCGIS_Addressing"` |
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
  "action": "government.usgis_gis1_georgetow_rows.get",
  "inputs": {
    "service": "GCGIS_Addressing",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis1.georgetowncountysc.org.

