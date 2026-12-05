# Fairfax County, Virginia Assessments and Sales

Fairfax County real estate records: appraised land, building and total value by tax year, and recorded sales with date, price and deed book and page.

- **Category:** government
- **Website:** https://www.fairfaxcounty.gov/maps/open-geospatial-data
- **API:** https://www.fairfaxcounty.gov
- **robots.txt:** 42 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Assessed values for a parcel

`government.us_fairfax_county_as_property_tax.get` · `GET /mercator/rest/services/GIS/ParcelPlusAssessedValues/MapServer/0/query` · passed 3/3 live tests, ~5346 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PIN='0492 45020104'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_fairfax_county_as_property_tax.get",
  "inputs": {
    "where": "PIN='0492 45020104'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recorded sales for a parcel

`government.us_fairfax_county_as_property_sales.get` · `GET /mercator/rest/services/GIS/ParcelPlusSales/MapServer/0/query` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PIN='0062 09  0010'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_fairfax_county_as_property_sales.get",
  "inputs": {
    "where": "PIN='0062 09  0010'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.fairfaxcounty.gov.
Forms found: 4 (1 search).

