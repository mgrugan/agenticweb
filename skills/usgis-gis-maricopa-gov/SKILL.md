# Maricopa County OET

Public records and map data published by Maricopa County OET in the United States: Municipal Annexation, Area Plan Land Use.

- **Category:** government
- **Website:** https://gis.maricopa.gov/arcgis/rest/services
- **API:** https://gis.maricopa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maricopa County OET

`government.usgis_gis_maricopa_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_maricopa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Annexation (Maricopa County OET)

`government.usgis_gis_maricopa_top1.get` · `GET /services/IndividualService/MunicipalAnnexations/MapServer/0/query` · passed 3/3 live tests, ~73 ms

This layer provides boundary lines and information regarding annexations for each municipality within Maricopa County.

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
  "action": "government.usgis_gis_maricopa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Area Plan Land Use (Maricopa County OET)

`government.usgis_gis_maricopa_top2.get` · `GET /services/PND/PlanNet/MapServer/0/query` · passed 3/3 live tests, ~129 ms

This feature is intended to provide land use information for the area plans within the unincorporated area of Maricopa County, Arizona.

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
  "action": "government.usgis_gis_maricopa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.maricopa.gov.

