# Ohio Department of Natural Resources

Public records and map data published by Ohio Department of Natural Resources in the United States: Oil And Gas Wells, Unitization Drilling Units, Well Pads.

- **Category:** government
- **Website:** https://services5.arcgis.com/ajRlmtxbNBjZggOT/arcgis/rest/services
- **API:** https://services5.arcgis.com/ajRlmtxbNBjZggOT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ohio Department of Natural Resources

`government.usgis_ohio_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~383 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ohio_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oil And Gas Wells (Ohio Department of Natural Resources)

`government.usgis_ohio_departmen_top1.get` · `GET /services/Oil_And_Gas_Wells/FeatureServer/3/query` · passed 3/3 live tests, ~92 ms

This dataset provides comprehensive information on the locations and characteristics of oil and gas wells throughout Ohio, maintained and regularly updated by the Ohio Department of Natural Resources. Data Update Frequency: Daily.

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
  "action": "government.usgis_ohio_departmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Unitization Drilling Units (Ohio Department of Natural Resources)

`government.usgis_ohio_departmen_top2.get` · `GET /services/Unitization_DrillingUnits_AGOL_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

This dataset, maintained by the Ohio Department of Natural Resources–Division of Oil and Gas Resources Management, provides information on the boundaries of unitizations and horizontal drilling units associated with oil and gas production in the Marcellus and Utica/Point Pleasant formations, reflect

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
  "action": "government.usgis_ohio_departmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Well Pads (Ohio Department of Natural Resources)

`government.usgis_ohio_departmen_top3.get` · `GET /services/Well_Pads/FeatureServer/2/query` · passed 3/3 live tests, ~81 ms

This dataset, maintained by the Ohio Department of Natural Resources, provides information on the locations of well pad entry roads and boundaries developed for horizontal drilling to access the Utica/Point Pleasant and Marcellus formations. Data Update Frequency: Daily.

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
  "action": "government.usgis_ohio_departmen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ohio Department of Natural Resources

`government.usgis_ohio_departmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Oil_And_Gas_Wells"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_ohio_departmen_rows.get",
  "inputs": {
    "service": "Oil_And_Gas_Wells",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

