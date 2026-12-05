# Oklahoma Department of Emergency Management

Public records and map data published by Oklahoma Department of Emergency Management in the United States: 1DA for IA Public Submissions form, WebEOC Layer - OK Counties.

- **Category:** government
- **Website:** https://services7.arcgis.com/JG0hnxGKFePcHZhj/arcgis/rest/services
- **API:** https://services7.arcgis.com/JG0hnxGKFePcHZhj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Department of Emergency Mana…

`government.usgis_oklahoma_depar_services.list` · `GET /services` · passed 3/3 live tests, ~181 ms

List the map data services published by Oklahoma Department of Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oklahoma_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WebEOC Layer - OK Counties (Oklahoma Department of Emergency Management)

`government.usgis_oklahoma_depar_top2.get` · `GET /services/ok_counties_3_f6ab5/FeatureServer/0/query` · passed 3/3 live tests, ~684 ms

This is an OK Counties layer that is feeding into WebEOC Default Oklahoma map that is applied to all operational boards. DO NOT DELETE.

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
  "action": "government.usgis_oklahoma_depar_top2.get",
  "inputs": {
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

- `/services/service_954ce7392162437292b2c1d1646e34e8_form/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

