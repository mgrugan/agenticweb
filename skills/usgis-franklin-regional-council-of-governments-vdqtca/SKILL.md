# Franklin Regional Council of Governments

Public records and map data published by Franklin Regional Council of Governments in the United States: MassachuesttsCounties, MassachusettsDeaths.

- **Category:** government
- **Website:** https://services5.arcgis.com/VdqtcAZv2bPFEKUQ/arcgis/rest/services
- **API:** https://services5.arcgis.com/VdqtcAZv2bPFEKUQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Franklin Regional Council of Governments

`government.usgis_franklin_regio_services.list` · `GET /services` · passed 3/3 live tests, ~262 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_franklin_regio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MassachuesttsCounties (Franklin Regional Council of Governments)

`government.usgis_franklin_regio_top1.get` · `GET /services/MassachuesttsCounties/FeatureServer/0/query` · passed 3/3 live tests, ~245 ms

Mass Counties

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
  "action": "government.usgis_franklin_regio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MassachusettsDeaths (Franklin Regional Council of Governments)

`government.usgis_franklin_regio_top2.get` · `GET /services/MassachusettsDeaths/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Mass deaths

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
  "action": "government.usgis_franklin_regio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Franklin Regional Council of Govern…

`government.usgis_franklin_regio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

Get rows from any data layer published by Franklin Regional Council of Governments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MassachuesttsCounties"` |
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
  "action": "government.usgis_franklin_regio_rows.get",
  "inputs": {
    "service": "MassachuesttsCounties",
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

