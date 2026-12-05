# Southeast Michigan Council of Governments (SEMCOG)

Public records and map data published by Southeast Michigan Council of Governments (SEMCOG) in the United States: Community Boundaries, 2017, Community Color Areas, County Boundaries, 2017.

- **Category:** government
- **Website:** https://services1.arcgis.com/xUx8EjNc6egUPYWh/arcgis/rest/services
- **API:** https://services1.arcgis.com/xUx8EjNc6egUPYWh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southeast Michigan Council of Governm…

`government.usgis_southeast_mich_services.list` · `GET /services` · passed 3/3 live tests, ~414 ms

List the map data services published by Southeast Michigan Council of Governments (SEMCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_southeast_mich_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Community Color Areas (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_southeast_mich_top2.get` · `GET /services/CommunityBoundaries_HPSL_All/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Colorized map of communities in Southeast Michigan.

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
  "action": "government.usgis_southeast_mich_top2.get",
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

- `/services/CommunityBoundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/County_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

