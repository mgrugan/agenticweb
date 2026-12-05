# Arizona State Land Department

Public records and map data published by Arizona State Land Department in the United States: Justice Court Precinct Boundaries, Court of Appeals, Justice Courts.

- **Category:** government
- **Website:** https://services1.arcgis.com/UpxtrwRYNaXVpkGe/arcgis/rest/services
- **API:** https://services1.arcgis.com/UpxtrwRYNaXVpkGe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Court of Appeals (Arizona State Land Department)

`government.usgis_arizona_state_top2.get` · `GET /services/Court_of_Appeals/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Court of Appeals within the State of Arizona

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
  "action": "government.usgis_arizona_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Justice Courts (Arizona State Land Department)

`government.usgis_arizona_state_top3.get` · `GET /services/Justice_Courts/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Justice Courts within the State of Arizona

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
  "action": "government.usgis_arizona_state_top3.get",
  "inputs": {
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

- `/services`: failed live test: unstable response shape
- `/services/Maricopa_County_Justice_Precincts_2012_and_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

