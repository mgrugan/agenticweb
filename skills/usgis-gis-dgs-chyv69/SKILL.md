# GIS DGS

Public records and map data published by GIS DGS in the United States: City of Alexandria Boundary, Committed Affordable Rentals, City Property and Facilities.

- **Category:** government
- **Website:** https://services2.arcgis.com/ChYV69FhfjwkvRmy/arcgis/rest/services
- **API:** https://services2.arcgis.com/ChYV69FhfjwkvRmy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GIS DGS

`government.usgis_gis_dgs_chyv69_services.list` · `GET /services` · passed 3/3 live tests, ~1039 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dgs_chyv69_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Alexandria Boundary (GIS DGS)

`government.usgis_gis_dgs_chyv69_top1.get` · `GET /services/City_of_Alexandria_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

Polygon layer depicting the political boundary of Alexandria, Virginia, developed by the City of Alexandria GIS.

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
  "action": "government.usgis_gis_dgs_chyv69_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Committed Affordable Rentals (GIS DGS)

`government.usgis_gis_dgs_chyv69_top2.get` · `GET /services/Committed_and_Affordable_Rentals/FeatureServer/20/query` · passed 3/3 live tests, ~117 ms

A point feature class showing the Committed and Affordable Rentals in the City of Alexandria. The Department of Housing calculates and determines the housing stock and provides the data to GIS to geocode. Data is continuously updated.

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
  "action": "government.usgis_gis_dgs_chyv69_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by GIS DGS

`government.usgis_gis_dgs_chyv69_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Alexandria_Boundary"` |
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
  "action": "government.usgis_gis_dgs_chyv69_rows.get",
  "inputs": {
    "service": "City_of_Alexandria_Boundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/City_Property_and_Facilities/FeatureServer/0/query`: failed live test: site returned an error

