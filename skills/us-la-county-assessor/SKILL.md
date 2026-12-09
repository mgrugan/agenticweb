# Los Angeles County Assessor Parcels

Look up Los Angeles County property parcels by address and get assessed values, use type and building details.

- **Category:** places
- **Website:** https://portal.assessor.lacounty.gov/
- **API:** https://portal.assessor.lacounty.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search parcels by address or parcel number

`places.us_la_county_assesso_property.search` · `GET /api/search` · passed 3/3 live tests, ~725 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"500 W Temple St"` |

Example:

```json
{
  "action": "places.us_la_county_assesso_property.search",
  "inputs": {
    "search": "500 W Temple St"
  }
}
```

### Parcel detail by assessor id number

`places.us_la_county_assesso_property.get` · `GET /api/parceldetail` · passed 3/3 live tests, ~273 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ain` | yes | string | `"8940365501"` |

Example:

```json
{
  "action": "places.us_la_county_assesso_property.get",
  "inputs": {
    "ain": "8940365501"
  }
}
```

## Site map

Crawled 1 page(s) on https://portal.assessor.lacounty.gov.

