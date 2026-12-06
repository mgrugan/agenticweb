# gis.tempe.gov

Public records and map data published by gis.tempe.gov in the United States: Code Violation Cases, Addresses.

- **Category:** government
- **Website:** https://gis.tempe.gov/arcgis/rest/services
- **API:** https://gis.tempe.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.tempe.gov

`government.usgis_gis_tempe_services.list` · `GET /services` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_tempe_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Code Violation Cases (gis.tempe.gov)

`government.usgis_gis_tempe_top1.get` · `GET /services/Open_Data/CodeViolationCase/FeatureServer/0/query` · passed 3/3 live tests, ~2299 ms

The location of code violation cases as reported by the City of Tempe's Code Enforcement Division, Community Development Department.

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
  "action": "government.usgis_gis_tempe_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (gis.tempe.gov)

`government.usgis_gis_tempe_top2.get` · `GET /services/Open_Data/Addresses/FeatureServer/4/query` · passed 3/3 live tests, ~756 ms

This dataset is a compilation of address point data for the City of Tempe. The dataset contains a point location and the official address (as defined by The Building Safety Division of Community Development) for all occupiable units.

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
  "action": "government.usgis_gis_tempe_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.tempe.gov.

