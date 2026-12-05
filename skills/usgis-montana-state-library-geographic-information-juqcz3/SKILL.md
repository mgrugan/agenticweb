# Montana State Library Geographic Information Services

Public records and map data published by Montana State Library Geographic Information Services in the United States: Office of Public Assistance by Town, Public Harmful Algal Bloom Reports WFL1, HCSDFSB by Region.

- **Category:** government
- **Website:** https://services3.arcgis.com/juqcZ3KnfEqg8N1S/arcgis/rest/services
- **API:** https://services3.arcgis.com/juqcZ3KnfEqg8N1S/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana State Library Geographic Info…

`government.usgis_montana_state_services.list` · `GET /services` · passed 3/3 live tests, ~771 ms

List the map data services published by Montana State Library Geographic Information Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Harmful Algal Bloom Reports WFL1 (Montana State Library Geographic Inf…

`government.usgis_montana_state_top2.get` · `GET /services/Public_Harmful_Algal_Bloom_Reports_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

HAB's reports during the 2020 season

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
  "action": "government.usgis_montana_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/GE8pI/FeatureServer/0/query`: failed live test: site returned an error
- `/services/pmj28/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

