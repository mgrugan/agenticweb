# Denver Public Health

Public records and map data published by Denver Public Health in the United States: Denver Neighborhood Boundaries, COVID Vaccine Counties, Co ZipCodes.

- **Category:** government
- **Website:** https://services.arcgis.com/G5stDUM5AyTfe9DI/arcgis/rest/services
- **API:** https://services.arcgis.com/G5stDUM5AyTfe9DI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Denver Public Health

`government.usgis_denver_public_services.list` · `GET /services` · passed 3/3 live tests, ~485 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_denver_public_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Co ZipCodes (Denver Public Health)

`government.usgis_denver_public_top3.get` · `GET /services/Co_ZipCodes/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Colorado Zip Codes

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
  "action": "government.usgis_denver_public_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Denver_Neighborhood_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/COVID_Vaccine_Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

