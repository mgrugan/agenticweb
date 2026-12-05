# PW GIS

Public records and map data published by PW GIS in the United States: City of Gainesville Public Works Infrastructure, Gainesville Parcels 35, Addresses AGO.

- **Category:** government
- **Website:** https://services2.arcgis.com/Zzhtlau4ccHkQgTu/arcgis/rest/services
- **API:** https://services2.arcgis.com/Zzhtlau4ccHkQgTu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PW GIS

`government.usgis_pw_gis_zzhtla_services.list` · `GET /services` · passed 3/3 live tests, ~1271 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pw_gis_zzhtla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Gainesville Public Works Infrastructure (PW GIS)

`government.usgis_pw_gis_zzhtla_top1.get` · `GET /services/PublicWorksInfrastructure_AGO/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Public works infrastructure assets for the City of Gainesville, including streets, sidewalks, curb ramps, streetlights, guardrails, bridge points, and related assets.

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
  "action": "government.usgis_pw_gis_zzhtla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gainesville Parcels 35 (PW GIS)

`government.usgis_pw_gis_zzhtla_top2.get` · `GET /services/Gainesville_Parcels_35/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

Parcel-level property records for the City of Gainesville, including ownership, assessment, land use, zoning, and related reference information. Updated (08/06/2026)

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
  "action": "government.usgis_pw_gis_zzhtla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses AGO (PW GIS)

`government.usgis_pw_gis_zzhtla_top3.get` · `GET /services/Addresses_AGO/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

Public facing layer of branch versioned COG addresses. Does not include vacant or retired addresses.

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
  "action": "government.usgis_pw_gis_zzhtla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PW GIS

`government.usgis_pw_gis_zzhtla_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PublicWorksInfrastructure_AGO"` |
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
  "action": "government.usgis_pw_gis_zzhtla_rows.get",
  "inputs": {
    "service": "PublicWorksInfrastructure_AGO",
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

