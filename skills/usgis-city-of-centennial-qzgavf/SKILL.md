# City of Centennial

Public records and map data published by City of Centennial in the United States: Airport Contours, Sales Tax Districts LGIM, Centennial Airport Influence Map WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/qzGaVFGfQxn25AYB/arcgis/rest/services
- **API:** https://services2.arcgis.com/qzGaVFGfQxn25AYB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Centennial

`government.usgis_city_of_centen_services.list` · `GET /services` · passed 3/3 live tests, ~1290 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_centen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Airport Contours (City of Centennial)

`government.usgis_city_of_centen_top1.get` · `GET /services/Airport_Contours/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Airport Contours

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
  "action": "government.usgis_city_of_centen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sales Tax Districts LGIM (City of Centennial)

`government.usgis_city_of_centen_top2.get` · `GET /services/Sales_Tax_Districts_LGIM/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

Sales Tax Districts with update labels. Published from the LGIM.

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
  "action": "government.usgis_city_of_centen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Centennial Airport Influence Map WFL1 (City of Centennial)

`government.usgis_city_of_centen_top3.get` · `GET /services/Centennial_Airport_Influence_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

Made on 3-7-23, with the latest authoritative data from the LGIM to feed into public facing map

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
  "action": "government.usgis_city_of_centen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Centennial

`government.usgis_city_of_centen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Airport_Contours"` |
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
  "action": "government.usgis_city_of_centen_rows.get",
  "inputs": {
    "service": "Airport_Contours",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

