# Texas Department of Public Safety

Public records and map data published by Texas Department of Public Safety in the United States: TDEM Regions and Districts, TxDOT Regions, Solar Eclipse Special Events 2024 Public View.

- **Category:** government
- **Website:** https://services7.arcgis.com/hGTLI6IggobDDKZV/arcgis/rest/services
- **API:** https://services7.arcgis.com/hGTLI6IggobDDKZV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Department of Public Safety

`government.usgis_texas_departme_services.list` · `GET /services` · passed 3/3 live tests, ~310 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_departme_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TDEM Regions and Districts (Texas Department of Public Safety)

`government.usgis_texas_departme_top1.get` · `GET /services/TDEM_Regions_and_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

6 regions and all Disaster Districts for the Texas Division of Emergency Management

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
  "action": "government.usgis_texas_departme_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TxDOT Regions (Texas Department of Public Safety)

`government.usgis_texas_departme_top2.get` · `GET /services/TxDOT_Regions/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Texas Department of Transportation Regions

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
  "action": "government.usgis_texas_departme_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Department of Public Safety

`government.usgis_texas_departme_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TDEM_Regions_and_Districts"` |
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
  "action": "government.usgis_texas_departme_rows.get",
  "inputs": {
    "service": "TDEM_Regions_and_Districts",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Solar_Eclipse_Special_Events_2024_Public_View/FeatureServer/0/query`: failed live test: site returned an error

