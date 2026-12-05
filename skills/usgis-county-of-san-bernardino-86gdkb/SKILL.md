# County of San Bernardino

Public records and map data published by County of San Bernardino in the United States: EPL Data, Floodplain Safety Overlay, City of Yucaipa Boundary.

- **Category:** government
- **Website:** https://services5.arcgis.com/86gdKBxZf7GIt2Or/arcgis/rest/services
- **API:** https://services5.arcgis.com/86gdKBxZf7GIt2Or/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of San Bernardino

`government.usgis_county_of_san_services.list` · `GET /services` · passed 3/3 live tests, ~466 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_san_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EPL Data (County of San Bernardino)

`government.usgis_county_of_san_top1.get` · `GET /services/EPL_Data/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

EPL Data, published by County of San Bernardino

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
  "action": "government.usgis_county_of_san_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Yucaipa Boundary (County of San Bernardino)

`government.usgis_county_of_san_top3.get` · `GET /services/City_of_Yucaipa_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

City limits shows the city limit boundary of the City of Yucaipa, San Bernardino County, California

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
  "action": "government.usgis_county_of_san_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of San Bernardino

`government.usgis_county_of_san_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EPL_Data"` |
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
  "action": "government.usgis_county_of_san_rows.get",
  "inputs": {
    "service": "EPL_Data",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Floodplain_Safety_Overlay/FeatureServer/0/query`: failed live test: site returned an error

