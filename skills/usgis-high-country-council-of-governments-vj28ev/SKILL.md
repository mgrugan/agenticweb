# High Country Council of Governments

Public records and map data published by High Country Council of Governments in the United States: AsheED Environmental Infrastructure, SevenDevils ParkandRecreation, Ashe County Roads.

- **Category:** government
- **Website:** https://services1.arcgis.com/vj28eVZMB2OMIUh5/arcgis/rest/services
- **API:** https://services1.arcgis.com/vj28eVZMB2OMIUh5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by High Country Council of Governments

`government.usgis_high_country_c_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_high_country_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AsheED Environmental Infrastructure (High Country Council of Governments)

`government.usgis_high_country_c_top1.get` · `GET /services/AsheED_Environmental_Infrastructure/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Service containing infrastructure and environmental data for Ashe County Economic Development Corporation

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
  "action": "government.usgis_high_country_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SevenDevils ParkandRecreation (High Country Council of Governments)

`government.usgis_high_country_c_top2.get` · `GET /services/SevenDevils_ParkandRecreation/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Town of Seven Devil's public park and recreational facilities.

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
  "action": "government.usgis_high_country_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ashe County Roads (High Country Council of Governments)

`government.usgis_high_country_c_top3.get` · `GET /services/Ashe_County_Roads_201706/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Ashe County, North Carolina road centerlines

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
  "action": "government.usgis_high_country_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by High Country Council of Governments

`government.usgis_high_country_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AsheED_Environmental_Infrastructure"` |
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
  "action": "government.usgis_high_country_c_rows.get",
  "inputs": {
    "service": "AsheED_Environmental_Infrastructure",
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

