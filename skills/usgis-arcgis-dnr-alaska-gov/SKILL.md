# Alaska Department of Natural Resources

Public records and map data published by Alaska Department of Natural Resources in the United States: Land Permit Or Lease, State Mining Claim, Easement.

- **Category:** government
- **Website:** https://arcgis.dnr.alaska.gov/arcgis/rest/services
- **API:** https://arcgis.dnr.alaska.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Alaska Department of Natural Resources

`government.usgis_arcgis_dnr_ala_services.list` · `GET /services` · passed 3/3 live tests, ~251 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_dnr_ala_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Land Permit Or Lease (Alaska Department of Natural Resources)

`government.usgis_arcgis_dnr_ala_top1.get` · `GET /services/OpenData/LandActivity_LandPermitOrLease/FeatureServer/0/query` · passed 3/3 live tests, ~297 ms

This data set was developed to provide the general public with easy access to land records information as it appears on the State status plats.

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
  "action": "government.usgis_arcgis_dnr_ala_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State Mining Claim (Alaska Department of Natural Resources)

`government.usgis_arcgis_dnr_ala_top2.get` · `GET /services/OpenData/NaturalResource_StateMiningClaim/FeatureServer/0/query` · passed 3/3 live tests, ~262 ms

Web feature service depicting active, pending and closed state mining claims.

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
  "action": "government.usgis_arcgis_dnr_ala_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Easement (Alaska Department of Natural Resources)

`government.usgis_arcgis_dnr_ala_top3.get` · `GET /services/OpenData/LandActivity_Easement/FeatureServer/0/query` · passed 3/3 live tests, ~265 ms

This data set was developed to provide the general public with easy access to land records information as it appears on the State status plats.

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
  "action": "government.usgis_arcgis_dnr_ala_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.dnr.alaska.gov.

