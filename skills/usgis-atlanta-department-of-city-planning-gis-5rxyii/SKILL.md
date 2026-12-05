# Atlanta Department of City Planning GIS

Public records and map data published by Atlanta Department of City Planning GIS in the United States: COA Tax Parcels - Daily Update, Historic Districts, Atlanta Main Street Districts.

- **Category:** government
- **Website:** https://services5.arcgis.com/5RxyIIJ9boPdptdo/arcgis/rest/services
- **API:** https://services5.arcgis.com/5RxyIIJ9boPdptdo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Atlanta Department of City Planning GIS

`government.usgis_atlanta_depart_services.list` · `GET /services` · passed 3/3 live tests, ~1455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_atlanta_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Historic Districts (Atlanta Department of City Planning GIS)

`government.usgis_atlanta_depart_top2.get` · `GET /services/Historic_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Historically designated areas in the City of Atlanta.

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
  "action": "government.usgis_atlanta_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Atlanta Main Street Districts (Atlanta Department of City Planning GIS)

`government.usgis_atlanta_depart_top3.get` · `GET /services/Atlanta_Main_Street_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

Active districts in the Atlanta Main Street program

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
  "action": "government.usgis_atlanta_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/coa_tax_parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

