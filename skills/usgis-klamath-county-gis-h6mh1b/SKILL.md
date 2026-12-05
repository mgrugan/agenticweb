# Klamath County GIS

Public records and map data published by Klamath County GIS in the United States: KC Taxlots, KC CoBoundary, BL FirePerimeter.

- **Category:** government
- **Website:** https://services.arcgis.com/H6Mh1bySxR4oHx6x/arcgis/rest/services
- **API:** https://services.arcgis.com/H6Mh1bySxR4oHx6x/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Klamath County GIS

`government.usgis_klamath_county_services.list` · `GET /services` · passed 3/3 live tests, ~427 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_klamath_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KC Taxlots (Klamath County GIS)

`government.usgis_klamath_county_top1.get` · `GET /services/KC_Taxlots/FeatureServer/1/query` · passed 3/3 live tests, ~313 ms

Klamath County Taxlots with Assr & Taxmap links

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
  "action": "government.usgis_klamath_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KC CoBoundary (Klamath County GIS)

`government.usgis_klamath_county_top2.get` · `GET /services/KC_CoBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Klamath County Boundary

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
  "action": "government.usgis_klamath_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BL FirePerimeter (Klamath County GIS)

`government.usgis_klamath_county_top3.get` · `GET /services/BL_FirePerimeter/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Bootleg Fire Perimeter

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
  "action": "government.usgis_klamath_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Klamath County GIS

`government.usgis_klamath_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"KC_Taxlots"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_klamath_county_rows.get",
  "inputs": {
    "service": "KC_Taxlots",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

