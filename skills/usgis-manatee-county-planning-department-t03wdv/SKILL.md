# Manatee County Planning Department

Public records and map data published by Manatee County Planning Department in the United States: Light Up Manatee, Incorporated Areas, OVERLAYS.

- **Category:** government
- **Website:** https://services1.arcgis.com/t03WDvnSR7gSDOB2/arcgis/rest/services
- **API:** https://services1.arcgis.com/t03WDvnSR7gSDOB2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Manatee County Planning Department

`government.usgis_manatee_county_services.list` · `GET /services` · passed 3/3 live tests, ~573 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_manatee_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Light Up Manatee (Manatee County Planning Department)

`government.usgis_manatee_county_top1.get` · `GET /services/Light_Up_Manatee/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Light Up Manatee Project Map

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
  "action": "government.usgis_manatee_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Incorporated Areas (Manatee County Planning Department)

`government.usgis_manatee_county_top2.get` · `GET /services/Incorporated_Areas/FeatureServer/10/query` · passed 3/3 live tests, ~125 ms

To show boundaries of unincorporated versus incorporated portions of Manatee County for planning purposes. Note: This feature class should be used for DISPLAY PURPOSES ONLY AND IS NOT BASED UPON LEGAL BOUNDARY DESCRIPTIONS. City boundaries are represented using parcel polygons only in some cases. R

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
  "action": "government.usgis_manatee_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Manatee County Planning Department

`government.usgis_manatee_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~8 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Light_Up_Manatee"` |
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
  "action": "government.usgis_manatee_county_rows.get",
  "inputs": {
    "service": "Light_Up_Manatee",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/OVERLAYS/FeatureServer/0/query`: failed live test: site returned an error

