# Lancaster GIS

Public records and map data published by Lancaster GIS in the United States: Medium Building Footprints, Lancaster Bikepath (View), Tapcards.

- **Category:** government
- **Website:** https://services1.arcgis.com/CRjnKyCe3OfYTMC3/arcgis/rest/services
- **API:** https://services1.arcgis.com/CRjnKyCe3OfYTMC3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lancaster Bikepath (View) (Lancaster GIS)

`government.usgis_lancaster_gis_top2.get` · `GET /services/Lancaster_Bikepath_view/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Lancaster, OH bikepath for all sections in completed status. Non-editable view layer.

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
  "action": "government.usgis_lancaster_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tapcards (Lancaster GIS)

`government.usgis_lancaster_gis_top3.get` · `GET /services/Tapcards/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Tapcard information for internal use only.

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
  "action": "government.usgis_lancaster_gis_top3.get",
  "inputs": {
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

- `/services`: failed live test: unstable response shape
- `/services/Building_Footprints_2023/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

