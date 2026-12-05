# University of Massachusetts Amherst Landscape Ecology Lab

Public records and map data published by University of Massachusetts Amherst Landscape Ecology Lab in the United States: H2HBoundsHostedFeatureLayer2024, Natures Network, Watersheds HUC 12.

- **Category:** government
- **Website:** https://services9.arcgis.com/oybA67QcoH46LtAV/arcgis/rest/services
- **API:** https://services9.arcgis.com/oybA67QcoH46LtAV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Massachusetts Amherst L…

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

List the map data services published by University of Massachusetts Amherst Landscape Ecology Lab

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Natures Network (University of Massachusetts Amherst Landscape Ecology Lab)

`government.usgis_university_of_top2.get` · `GET /services/Natures_Network/FeatureServer/16/query` · passed 3/3 live tests, ~113 ms

Natures Network, published by University of Massachusetts Amherst Landscape Ecology Lab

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
  "action": "government.usgis_university_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Watersheds HUC 12 (University of Massachusetts Amherst Landscape Ecology Lab)

`government.usgis_university_of_top3.get` · `GET /services/Watersheds__HUC_12_/FeatureServer/5/query` · passed 3/3 live tests, ~121 ms

Watersheds HUC 12, published by University of Massachusetts Amherst Landscape Ecology Lab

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
  "action": "government.usgis_university_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/H2HBoundsHostedFeatureLayer2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

