# ASUS GIS Team

Public records and map data published by ASUS GIS Team in the United States: ASUS Offices, ASUS Installation Mask, ASUS Installations.

- **Category:** government
- **Website:** https://services6.arcgis.com/34mFz25eTkpw89t9/arcgis/rest/services
- **API:** https://services6.arcgis.com/34mFz25eTkpw89t9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ASUS GIS Team

`government.usgis_asus_gis_team_services.list` · `GET /services` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_asus_gis_team_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ASUS Offices (ASUS GIS Team)

`government.usgis_asus_gis_team_top1.get` · `GET /services/ASUS_Offices/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Location of ASUS Offices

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
  "action": "government.usgis_asus_gis_team_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ASUS Installation Mask (ASUS GIS Team)

`government.usgis_asus_gis_team_top2.get` · `GET /services/ASUS_Installation_Mask/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

ASUS Installation Highlights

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
  "action": "government.usgis_asus_gis_team_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ASUS Installations (ASUS GIS Team)

`government.usgis_asus_gis_team_top3.get` · `GET /services/ASUS_Installations/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Outline of military installations that ASUS serves.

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
  "action": "government.usgis_asus_gis_team_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ASUS GIS Team

`government.usgis_asus_gis_team_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ASUS_Offices"` |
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
  "action": "government.usgis_asus_gis_team_rows.get",
  "inputs": {
    "service": "ASUS_Offices",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

