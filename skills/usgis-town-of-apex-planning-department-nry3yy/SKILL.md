# Town of Apex Planning Department

Public records and map data published by Town of Apex Planning Department in the United States: Zoning Districts, Rezoning Requests in Apex, NC, Apex Extraterritorial Jurisdiction (ETJ).

- **Category:** government
- **Website:** https://services1.arcgis.com/nry3yyvaEfskMEXA/arcgis/rest/services
- **API:** https://services1.arcgis.com/nry3yyvaEfskMEXA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Apex Planning Department

`government.usgis_town_of_apex_p_services.list` · `GET /services` · passed 3/3 live tests, ~198 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_apex_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Districts (Town of Apex Planning Department)

`government.usgis_town_of_apex_p_top1.get` · `GET /services/Zoning_Conditions/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Zoning classification database with hyperlinks to zoning conditions approved on a case-by-case basis by the Town of Apex.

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
  "action": "government.usgis_town_of_apex_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Apex Extraterritorial Jurisdiction (ETJ) (Town of Apex Planning Department)

`government.usgis_town_of_apex_p_top3.get` · `GET /services/ETJ/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

This feature service depicts the area with the Town of Apex's ETJ (Extraterritorial Jurisdiction). These areas are not within the corporate limits but fall under Apex zoning and permitting authority.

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
  "action": "government.usgis_town_of_apex_p_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Apex Planning Department

`government.usgis_town_of_apex_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~213 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning_Conditions"` |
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
  "action": "government.usgis_town_of_apex_p_rows.get",
  "inputs": {
    "service": "Zoning_Conditions",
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

## Not used

- `/services/Rezoning/FeatureServer/0/query`: failed live test: site returned an error

