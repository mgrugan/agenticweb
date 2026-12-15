# City of Flagstaff

Public records and map data published by City of Flagstaff in the United States: City of Flagstaff, AZ Buildings, Yavapai County, AZ Buildings, City of Queen Creek, AZ Buildings.

- **Category:** government
- **Website:** https://services6.arcgis.com/Do88DoK2xjTUCXd1/arcgis/rest/services
- **API:** https://services6.arcgis.com/Do88DoK2xjTUCXd1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Flagstaff

`government.usgis_city_of_flagst_services.list` · `GET /services` · passed 3/3 live tests, ~324 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_flagst_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Flagstaff, AZ Buildings (City of Flagstaff)

`government.usgis_city_of_flagst_top1.get` · `GET /services/Flagstaff_AZ_Buildings/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

This layer contains the pre-processed building polygons for the City of Flagstaff, Arizona import to OpenStreetMap.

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
  "action": "government.usgis_city_of_flagst_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Yavapai County, AZ Buildings (City of Flagstaff)

`government.usgis_city_of_flagst_top2.get` · `GET /services/Yavapai_County_AZ_Buildings/FeatureServer/0/query` · passed 3/3 live tests, ~46 ms

This layer contains building footprints for Yavapai County, Arizona that have been prepared to be added to OpenStreetMap.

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
  "action": "government.usgis_city_of_flagst_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Queen Creek, AZ Buildings (City of Flagstaff)

`government.usgis_city_of_flagst_top3.get` · `GET /services/Queen_Creek_AZ_Buildings/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

This layer contains building footprints for Queen Creek, Arizona that have been prepared to be added to OpenStreetMap.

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
  "action": "government.usgis_city_of_flagst_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Flagstaff

`government.usgis_city_of_flagst_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Flagstaff_AZ_Buildings"` |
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
  "action": "government.usgis_city_of_flagst_rows.get",
  "inputs": {
    "service": "Flagstaff_AZ_Buildings",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

