# City of Sanford

Public records and map data published by City of Sanford in the United States: ElectoralDistricts, edit.

- **Category:** government
- **Website:** https://services1.arcgis.com/EPXb1p5YttfWtj8l/arcgis/rest/services
- **API:** https://services1.arcgis.com/EPXb1p5YttfWtj8l/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Sanford

`government.usgis_city_of_sanfor_services.list` · `GET /services` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_sanfor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ElectoralDistricts (City of Sanford)

`government.usgis_city_of_sanfor_top1.get` · `GET /services/ElectoralDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

Map service showing elected officials at the municipa, county, state and national level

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
  "action": "government.usgis_city_of_sanfor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Edit (City of Sanford)

`government.usgis_city_of_sanfor_top2.get` · `GET /services/MyGovernmentServices/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Sanford municipal services layers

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
  "action": "government.usgis_city_of_sanfor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Sanford

`government.usgis_city_of_sanfor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElectoralDistricts"` |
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
  "action": "government.usgis_city_of_sanfor_rows.get",
  "inputs": {
    "service": "ElectoralDistricts",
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

