# Lindenwood GIS

Public records and map data published by Lindenwood GIS in the United States: UsHist 13Colonies features, Grant Maps 061517, PublicSchools 2hrbuffer.

- **Category:** government
- **Website:** https://services3.arcgis.com/6TczvWhyxByB6sEl/arcgis/rest/services
- **API:** https://services3.arcgis.com/6TczvWhyxByB6sEl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lindenwood GIS

`government.usgis_lindenwood_gis_services.list` · `GET /services` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lindenwood_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UsHist 13Colonies features (Lindenwood GIS)

`government.usgis_lindenwood_gis_top1.get` · `GET /services/UsHist_13Colonies_features/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

The thirteen original American colonies and neighboring territories.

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
  "action": "government.usgis_lindenwood_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Grant Maps 061517 (Lindenwood GIS)

`government.usgis_lindenwood_gis_top2.get` · `GET /services/Grant_Maps_061517/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

School District feature classes used for the ESRI Support Grant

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
  "action": "government.usgis_lindenwood_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PublicSchools 2hrbuffer (Lindenwood GIS)

`government.usgis_lindenwood_gis_top3.get` · `GET /services/PublicSchools_2hrbuffer/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

2017 Public Schools in the State of Missouri found within the 2hr drive-time buffer from Lindenwood University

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
  "action": "government.usgis_lindenwood_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lindenwood GIS

`government.usgis_lindenwood_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UsHist_13Colonies_features"` |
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
  "action": "government.usgis_lindenwood_gis_rows.get",
  "inputs": {
    "service": "UsHist_13Colonies_features",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

