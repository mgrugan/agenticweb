# American College of Radiology

Public records and map data published by American College of Radiology in the United States: Lung Cancer Atlas Counties, ACR Lung Cancer Screening Registry (LCSR), Commission on Cancer (CoC) Hospitals (2023).

- **Category:** government
- **Website:** https://services7.arcgis.com/J9jeXlOE0ttzzuBr/arcgis/rest/services
- **API:** https://services7.arcgis.com/J9jeXlOE0ttzzuBr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by American College of Radiology

`government.usgis_american_colle_services.list` · `GET /services` · passed 3/3 live tests, ~438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_american_colle_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ACR Lung Cancer Screening Registry (LCSR) (American College of Radiology)

`government.usgis_american_colle_top2.get` · `GET /services/ACR_LCSR/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Locations of the American College of Radiology's Lung Cancer Screening Registry facilities retrieved from ACR website.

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
  "action": "government.usgis_american_colle_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Commission on Cancer (CoC) Hospitals (2023) (American College of Radiology)

`government.usgis_american_colle_top3.get` · `GET /services/CoC_Hospitals_2023/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Commission on Cancer (CoC) - accredited health care facilities retrieved Sep 2023.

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
  "action": "government.usgis_american_colle_top3.get",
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

- `/services/Lung_Cancer_Atlas_Counties_V2/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

