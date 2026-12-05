# maps.elbertcounty-co.gov

Public records and map data published by maps.elbertcounty-co.gov in the United States: PLSS Townships of Elbert County Colorado, PLSS Sections of Elbert County Colorado, Incorporated Municipalities of Elbert County Colorado.

- **Category:** government
- **Website:** https://maps.elbertcounty-co.gov/data/rest/services
- **API:** https://maps.elbertcounty-co.gov/data/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.elbertcounty-co.gov

`government.usgis_maps_elbertcou_services.list` · `GET /services` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_elbertcou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLSS Townships of Elbert County Colorado (maps.elbertcounty-co.gov)

`government.usgis_maps_elbertcou_top1.get` · `GET /services/PLSS_Townships_of_Elbert_County_Colorado/FeatureServer/17/query` · passed 3/3 live tests, ~326 ms

PLSS Townships of Elbert County Colorado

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
  "action": "government.usgis_maps_elbertcou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS Sections of Elbert County Colorado (maps.elbertcounty-co.gov)

`government.usgis_maps_elbertcou_top2.get` · `GET /services/PLSS_Sections_of_Elbert_County_Colorado/FeatureServer/18/query` · passed 3/3 live tests, ~684 ms

PLSS Sections of Elbert County Colorado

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
  "action": "government.usgis_maps_elbertcou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Incorporated Municipalities of Elbert County Colorado (maps.elbertcounty-co.gov)

`government.usgis_maps_elbertcou_top3.get` · `GET /services/Incorporated_Municipalities_of_Elbert_County_Colorado/FeatureServer/2/query` · passed 3/3 live tests, ~68 ms

Incorporated Municipalities data is maintained as a polygon layer for representing the geographic area of a city, town, village, or other subdivision of Elbert County.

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
  "action": "government.usgis_maps_elbertcou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by maps.elbertcounty-co.gov

`government.usgis_maps_elbertcou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PLSS_Townships_of_Elbert_County_Colorado"` |
| `layer` | yes | integer | `17` |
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
  "action": "government.usgis_maps_elbertcou_rows.get",
  "inputs": {
    "service": "PLSS_Townships_of_Elbert_County_Colorado",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.elbertcounty-co.gov.

