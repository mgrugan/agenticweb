# Ascension Parish GIS Division

Public records and map data published by Ascension Parish GIS Division in the United States: AscensionGeneralLayers, 2020 Population Council.

- **Category:** government
- **Website:** https://services3.arcgis.com/MPDCWPaA1jcduAb1/arcgis/rest/services
- **API:** https://services3.arcgis.com/MPDCWPaA1jcduAb1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### AscensionGeneralLayers (Ascension Parish GIS Division)

`government.usgis_ascension_pari_top1.get` · `GET /services/AscensionGeneralLayers/FeatureServer/0/query` · passed 3/3 live tests, ~739 ms

General Base layers for polygons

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
  "action": "government.usgis_ascension_pari_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ascension Parish GIS Division

`government.usgis_ascension_pari_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AscensionGeneralLayers"` |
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
  "action": "government.usgis_ascension_pari_rows.get",
  "inputs": {
    "service": "AscensionGeneralLayers",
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

## Not used

- `/services`: failed live test: unstable response shape
- `/services/2020_Population_Council/FeatureServer/0/query`: failed live test: site returned an error

