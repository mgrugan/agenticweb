# pks.gis@phoenix.gov

Public records and map data published by pks.gis@phoenix.gov in the United States: City of Phoenix City Limits Mask, Community Centers, 602 Day Locations.

- **Category:** government
- **Website:** https://maps.phoenix.gov/pub/rest/services
- **API:** https://maps.phoenix.gov/pub/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by pks.gis@phoenix.gov

`government.usgis_maps_phoenix_services.list` · `GET /services` · passed 3/3 live tests, ~302 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_phoenix_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Phoenix City Limits Mask (pks.gis@phoenix.gov)

`government.usgis_maps_phoenix_top1.get` · `GET /services/Public/CityLimit/MapServer/1/query` · passed 3/3 live tests, ~154 ms

Data which shows the official mask of the city limits boundary for the City of Phoenix. The data by default is a transparent orange fill, but can be adjusted to be shown in any color scheme.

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
  "action": "government.usgis_maps_phoenix_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Centers (pks.gis@phoenix.gov)

`government.usgis_maps_phoenix_top2.get` · `GET /services/Public/ParksOpenData/MapServer/14/query` · passed 3/3 live tests, ~367 ms

This dataset shows the community centers within Phoenix city limits managed by the City of Phoenix Parks and Recreation Department.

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
  "action": "government.usgis_maps_phoenix_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 602 Day Locations (pks.gis@phoenix.gov)

`government.usgis_maps_phoenix_top3.get` · `GET /services/Public/PHX_602_Day_Locations/MapServer/1/query` · passed 3/3 live tests, ~158 ms

Annually on June 2, the Phoenix community celebrates 602 Day, which aligns the calendar date with the city’s most historically significant area code. Businesses throughout the city get involved by offering various discounts and promotions or hosting special events. In 2025, more than 250 businesses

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
  "action": "government.usgis_maps_phoenix_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.phoenix.gov.

