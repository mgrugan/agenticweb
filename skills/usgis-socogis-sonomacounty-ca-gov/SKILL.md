# Permit Sonoma

Public records and map data published by Permit Sonoma in the United States: Addresses, Regional Parks Boundaries (Public), Parcels Public.

- **Category:** government
- **Website:** https://socogis.sonomacounty.ca.gov/map/rest/services
- **API:** https://socogis.sonomacounty.ca.gov/map/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Permit Sonoma

`government.usgis_socogis_sonoma_services.list` · `GET /services` · passed 3/3 live tests, ~516 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_socogis_sonoma_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Addresses (Permit Sonoma)

`government.usgis_socogis_sonoma_top1.get` · `GET /services/BASEPublic/Addresses_Public/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

‘Addresses Public' is a seamless, county-wide GIS point layer for Sonoma County that provides a comprehensive collection of known physical addresses (either “official” or “alias addresses”). This layer is used by 911 dispatchers and other emergency personal in the Sonoma County Public Safety Consort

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
  "action": "government.usgis_socogis_sonoma_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regional Parks Boundaries (Public) (Permit Sonoma)

`government.usgis_socogis_sonoma_top2.get` · `GET /services/PARKPublic/Regional_Parks_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~660 ms

Regional Parks Boundaries (Public), published by Permit Sonoma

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
  "action": "government.usgis_socogis_sonoma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels Public (Permit Sonoma)

`government.usgis_socogis_sonoma_top3.get` · `GET /services/CRAPublic/ParcelsPublic/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

‘Parcels Public’ is a seamless, county-wide GIS parcel layer intended to support visualization, query, and analysis of current land records. This layer is a partial view of the Information Sales System (ISS) extract, a report of property characteristics taken from the County’s Megabyte Property Tax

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
  "action": "government.usgis_socogis_sonoma_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://socogis.sonomacounty.ca.gov.

