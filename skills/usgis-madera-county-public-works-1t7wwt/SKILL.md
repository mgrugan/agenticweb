# Madera County Public Works

Public records and map data published by Madera County Public Works in the United States: Public Works WFL1, Public Works Other Dept Layers, MC Public Works Info WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/1t7wwtWWQetYRAXB/arcgis/rest/services
- **API:** https://services6.arcgis.com/1t7wwtWWQetYRAXB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Madera County Public Works

`government.usgis_madera_county_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_madera_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Works WFL1 (Madera County Public Works)

`government.usgis_madera_county_top1.get` · `GET /services/Public_Works_WFL1/FeatureServer/66/query` · passed 3/3 live tests, ~81 ms

Public Works Information Look Up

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
  "action": "government.usgis_madera_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Works Other Dept Layers (Madera County Public Works)

`government.usgis_madera_county_top2.get` · `GET /services/Public_Works_Other_Dept_Layers/FeatureServer/5/query` · passed 3/3 live tests, ~91 ms

Various layers from other departments.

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
  "action": "government.usgis_madera_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MC Public Works Info WFL1 (Madera County Public Works)

`government.usgis_madera_county_top3.get` · `GET /services/MC_Public_Works_Info_WFL1/FeatureServer/72/query` · passed 3/3 live tests, ~92 ms

Layers for Madera County Public Works of various informaiton from roads, bridges, traffic signs, Maintenance Districts and transit stops.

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
  "action": "government.usgis_madera_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Madera County Public Works

`government.usgis_madera_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Works_WFL1"` |
| `layer` | yes | integer | `66` |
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
  "action": "government.usgis_madera_county_rows.get",
  "inputs": {
    "service": "Public_Works_WFL1",
    "layer": 66,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

