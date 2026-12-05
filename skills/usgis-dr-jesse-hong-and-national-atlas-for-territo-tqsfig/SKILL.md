# Dr. Jesse Hong and National Atlas for territorial boundaries

Public records and map data published by Dr. Jesse Hong and National Atlas for territorial boundaries in the United States: territorial expansion 17, VA Settlements VGA, popovertimea.

- **Category:** government
- **Website:** https://services1.arcgis.com/TQSFiGYN0xveoERF/arcgis/rest/services
- **API:** https://services1.arcgis.com/TQSFiGYN0xveoERF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dr. Jesse Hong and National Atlas for…

`government.usgis_dr_jesse_hong_services.list` · `GET /services` · passed 3/3 live tests, ~699 ms

List the map data services published by Dr. Jesse Hong and National Atlas for territorial boundaries

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dr_jesse_hong_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Territorial expansion 17 (Dr. Jesse Hong and National Atlas for territorial b…

`government.usgis_dr_jesse_hong_top1.get` · `GET /services/territorial_expansion_17/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Territorial expansion of the United States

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
  "action": "government.usgis_dr_jesse_hong_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VA Settlements VGA (Dr. Jesse Hong and National Atlas for territorial boundar…

`government.usgis_dr_jesse_hong_top2.get` · `GET /services/VA_Settlements_VGA/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Historical map service showing English settlement patterns in Virginia in 1634, including settlements, churches, rivers, Jamestown, and colonial boundaries.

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
  "action": "government.usgis_dr_jesse_hong_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Popovertimea (Dr. Jesse Hong and National Atlas for territorial boundaries)

`government.usgis_dr_jesse_hong_top3.get` · `GET /services/popovertimea/FeatureServer/0/query` · passed 3/3 live tests, ~187 ms

Population data Virginia.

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
  "action": "government.usgis_dr_jesse_hong_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dr. Jesse Hong and National Atlas f…

`government.usgis_dr_jesse_hong_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

Get rows from any data layer published by Dr. Jesse Hong and National Atlas for territorial boundaries

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"territorial_expansion_17"` |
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
  "action": "government.usgis_dr_jesse_hong_rows.get",
  "inputs": {
    "service": "territorial_expansion_17",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

