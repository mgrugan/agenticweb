# The City and County of Denver

Public records and map data published by The City and County of Denver in the United States: Parcels, Fire Districts, Statistical Neighborhood.

- **Category:** government
- **Website:** https://services1.arcgis.com/zdB7qR0BtYrg0Xpl/arcgis/rest/services
- **API:** https://services1.arcgis.com/zdB7qR0BtYrg0Xpl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The City and County of Denver

`government.usgis_the_city_and_c_services.list` · `GET /services` · passed 3/3 live tests, ~965 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_city_and_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (The City and County of Denver)

`government.usgis_the_city_and_c_top1.get` · `GET /services/ODC_PROP_PARCELS_A/FeatureServer/245/query` · passed 3/3 live tests, ~65 ms

To show parcels within the City and County of Denver as they are represented graphically. The geometry of this data is not of survey quality and should not be used for survey purposes. It is for general reference purposes only.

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
  "action": "government.usgis_the_city_and_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Districts (The City and County of Denver)

`government.usgis_the_city_and_c_top2.get` · `GET /services/ODC_FIRE_DISTRICT_A/FeatureServer/64/query` · passed 3/3 live tests, ~76 ms

A polygon layer of Denver Fire Department District Boundaries.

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
  "action": "government.usgis_the_city_and_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Statistical Neighborhood (The City and County of Denver)

`government.usgis_the_city_and_c_top3.get` · `GET /services/ODC_ADMN_NEIGHBORHOOD_A/FeatureServer/13/query` · passed 3/3 live tests, ~82 ms

Many city agencies, such as the Denver Police Department and others, continue to use Statistical Neighborhoods as a convenient way of comparing one geographic area to another over time.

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
  "action": "government.usgis_the_city_and_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The City and County of Denver

`government.usgis_the_city_and_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ODC_PROP_PARCELS_A"` |
| `layer` | yes | integer | `245` |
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
  "action": "government.usgis_the_city_and_c_rows.get",
  "inputs": {
    "service": "ODC_PROP_PARCELS_A",
    "layer": 245,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

