# County Appraisal District BIS Consultants

Public records and map data published by County Appraisal District BIS Consultants in the United States: CCWSD Leak Density WFL1, Coryell City Water Supply District System Map WFL1, Elm Creek Water Supply Corporation WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/AIKMFC1P7gpNycCX/arcgis/rest/services
- **API:** https://services9.arcgis.com/AIKMFC1P7gpNycCX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County Appraisal District BIS Consult…

`government.usgis_county_apprais_services.list` · `GET /services` · passed 3/3 live tests, ~157 ms

List the map data services published by County Appraisal District BIS Consultants

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_apprais_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CCWSD Leak Density WFL1 (County Appraisal District BIS Consultants)

`government.usgis_county_apprais_top1.get` · `GET /services/CCWSD_Leak_Density_WFL1/FeatureServer/4/query` · passed 3/3 live tests, ~131 ms

CCWSD Leaks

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
  "action": "government.usgis_county_apprais_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Coryell City Water Supply District System Map WFL1 (County Appraisal District…

`government.usgis_county_apprais_top2.get` · `GET /services/Coryell_City_Water_Supply_District_System_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

CCWSD System Map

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
  "action": "government.usgis_county_apprais_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elm Creek Water Supply Corporation WFL1 (County Appraisal District BIS Consul…

`government.usgis_county_apprais_top3.get` · `GET /services/Elm_Creek_Water_Supply_Corporation_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~102 ms

Elm Creek WSC Supply Map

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
  "action": "government.usgis_county_apprais_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County Appraisal District BIS Consu…

`government.usgis_county_apprais_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~137 ms

Get rows from any data layer published by County Appraisal District BIS Consultants

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CCWSD_Leak_Density_WFL1"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_county_apprais_rows.get",
  "inputs": {
    "service": "CCWSD_Leak_Density_WFL1",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

