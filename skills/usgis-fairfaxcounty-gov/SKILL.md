# fairfaxcounty.gov

Public records and map data published by fairfaxcounty.gov in the United States: Park Amenity Locator, Picnic Locator, Permitted Food Establishment.

- **Category:** government
- **Website:** https://www.fairfaxcounty.gov/gispub2/rest/services
- **API:** https://www.fairfaxcounty.gov/gispub2/rest
- **robots.txt:** 42 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by fairfaxcounty.gov

`government.usgis_fairfaxcounty_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fairfaxcounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Park Amenity Locator (fairfaxcounty.gov)

`government.usgis_fairfaxcounty_top1.get` · `GET /services/FCPA/ParkAmenityLocator/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

This feature layer supports the Park Amenity Locator web application. The primary dataset included is the Park Amenities dataset.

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
  "action": "government.usgis_fairfaxcounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Picnic Locator (fairfaxcounty.gov)

`government.usgis_fairfaxcounty_top2.get` · `GET /services/FCPA/PicnicLocator/FeatureServer/1/query` · passed 3/3 live tests, ~168 ms

This feature layer supports the Picnic Locator web application, created to support the public in finding a location to picnic. The primary dataset included is the Reservable Facilities dataset.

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
  "action": "government.usgis_fairfaxcounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Permitted Food Establishment (fairfaxcounty.gov)

`government.usgis_fairfaxcounty_top3.get` · `GET /services/Health/PermittedFoodEstablishments/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

This layer shows the locations of permitted food establishments (restaurants) within Fairfax County, the City of Fairfax, and the City of Falls Church and allows users to download inspection reports for those restaurants.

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
  "action": "government.usgis_fairfaxcounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fairfaxcounty.gov.

