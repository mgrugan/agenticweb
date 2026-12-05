# Funding provided the West Virginia Bureau for Public Health.

Public records and map data published by Funding provided the West Virginia Bureau for Public Health. in the United States: R4 Active Businesses March 21 WFL1, Abandoned and Dilapidated Buildings Web Map WFL1, Abandoned and Dilapidated Buildings.

- **Category:** government
- **Website:** https://services8.arcgis.com/aPNo3KjV6fgrbzfN/arcgis/rest/services
- **API:** https://services8.arcgis.com/aPNo3KjV6fgrbzfN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Funding provided the West Virginia Bu…

`government.usgis_funding_provid_services.list` · `GET /services` · passed 3/3 live tests, ~382 ms

List the map data services published by Funding provided the West Virginia Bureau for Public Health.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_funding_provid_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### R4 Active Businesses March 21 WFL1 (Funding provided the West Virginia Bureau…

`government.usgis_funding_provid_top1.get` · `GET /services/R4_Active_Businesses_March_21_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Updated Monday March 29, 2021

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
  "action": "government.usgis_funding_provid_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Abandoned and Dilapidated Buildings Web Map WFL1 (Funding provided the West V…

`government.usgis_funding_provid_top2.get` · `GET /services/Abandoned_and_Dilapidated_Buildings_Web_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

Abandoned and dilapidated buildings found within Webster County, some businesses mixed in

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
  "action": "government.usgis_funding_provid_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Abandoned and Dilapidated Buildings (Funding provided the West Virginia Burea…

`government.usgis_funding_provid_top3.get` · `GET /services/Abandoned_and_Dilapidated_Buildings/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Webster County abandoned and dilapidated buildings, some businesses will need to be extracted.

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
  "action": "government.usgis_funding_provid_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Funding provided the West Virginia …

`government.usgis_funding_provid_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~131 ms

Get rows from any data layer published by Funding provided the West Virginia Bureau for Public Health.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"R4_Active_Businesses_March_21_WFL1"` |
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
  "action": "government.usgis_funding_provid_rows.get",
  "inputs": {
    "service": "R4_Active_Businesses_March_21_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

