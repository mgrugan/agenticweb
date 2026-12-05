# Alameda County Registrar of Voters

Public records and map data published by Alameda County Registrar of Voters in the United States: Parcels, Districts Lookup Supplemental Layers, AC Transit District Wards.

- **Category:** government
- **Website:** https://services5.arcgis.com/ROBnTHSNjoZ2Wm1P/arcgis/rest/services
- **API:** https://services5.arcgis.com/ROBnTHSNjoZ2Wm1P/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Alameda County Registrar of Voters

`government.usgis_alameda_county_services.list` · `GET /services` · passed 3/3 live tests, ~727 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_alameda_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Alameda County Registrar of Voters)

`government.usgis_alameda_county_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

Alameda County Parcel Boundaries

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
  "action": "government.usgis_alameda_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Districts Lookup Supplemental Layers (Alameda County Registrar of Voters)

`government.usgis_alameda_county_top2.get` · `GET /services/Districts_Lookup_Supplemental_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

For draft districts lookup up proof of concept application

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
  "action": "government.usgis_alameda_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AC Transit District Wards (Alameda County Registrar of Voters)

`government.usgis_alameda_county_top3.get` · `GET /services/AC_Transit_District_Wards/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

To be used in the mapping of AC Transit District Wards within Alameda County.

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
  "action": "government.usgis_alameda_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Alameda County Registrar of Voters

`government.usgis_alameda_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_alameda_county_rows.get",
  "inputs": {
    "service": "Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

