# Gresham GIS Team

Public records and map data published by Gresham GIS Team in the United States: Crimes public, Gresham City Limits.

- **Category:** government
- **Website:** https://services6.arcgis.com/8RqShouHu44gYmHT/arcgis/rest/services
- **API:** https://services6.arcgis.com/8RqShouHu44gYmHT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Gresham GIS Team

`government.usgis_gresham_gis_te_services.list` · `GET /services` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gresham_gis_te_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Crimes public (Gresham GIS Team)

`government.usgis_gresham_gis_te_top1.get` · `GET /services/Crimes_public_322ab2e53c114550be2571e79ee69a2f/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

A layer view used to display crimes data in public-facing applications and for open data download.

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
  "action": "government.usgis_gresham_gis_te_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gresham City Limits (Gresham GIS Team)

`government.usgis_gresham_gis_te_top2.get` · `GET /services/City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Visual representation of boundary for mapping; illustrations. For general mapping and analysis.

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
  "action": "government.usgis_gresham_gis_te_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Gresham GIS Team

`government.usgis_gresham_gis_te_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Crimes_public_322ab2e53c114550be2571e79ee69a2f"` |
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
  "action": "government.usgis_gresham_gis_te_rows.get",
  "inputs": {
    "service": "Crimes_public_322ab2e53c114550be2571e79ee69a2f",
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

