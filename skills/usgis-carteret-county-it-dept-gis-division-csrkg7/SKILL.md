# Carteret County IT Dept-GIS Division

Public records and map data published by Carteret County IT Dept-GIS Division in the United States: ZipCodeLabels, Layers.

- **Category:** government
- **Website:** https://services1.arcgis.com/CsRkg76wVkJL8hZq/arcgis/rest/services
- **API:** https://services1.arcgis.com/CsRkg76wVkJL8hZq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Carteret County IT Dept-GIS Division

`government.usgis_carteret_count_services.list` · `GET /services` · passed 3/3 live tests, ~819 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_carteret_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Layers (Carteret County IT Dept-GIS Division)

`government.usgis_carteret_count_top2.get` · `GET /services/Layers/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Main layers for backup in AGOL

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
  "action": "government.usgis_carteret_count_top2.get",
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

- `/services/ZipCodeLabels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

