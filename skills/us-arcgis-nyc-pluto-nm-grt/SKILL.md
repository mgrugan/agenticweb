# ArcGIS Online: NYC PLUTO and New Mexico Gross Receipts Tax

Hosted layers: New York City's PLUTO tax lot file (owner, building class, assessed land and total value, exemptions) and New Mexico's gross receipts tax location codes and rates.

- **Category:** government
- **Website:** https://www.nyc.gov/content/planning/pages/resources/datasets/mappluto-pluto-change
- **API:** https://services5.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find New York City tax lots

`government.us_arcgis_nyc_pluto_property_tax.get` · `GET /GfwWNkhOj9bNBqoJ/arcgis/rest/services/MAPPLUTO/FeatureServer/0/query` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"BBL=1000010100"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_nyc_pluto_property_tax.get",
  "inputs": {
    "where": "BBL=1000010100",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Mexico gross receipts tax rate for a location

`government.us_arcgis_nyc_pluto_sales_tax.get` · `GET /f4lpEvI6fkgVYigk/arcgis/rest/services/New_Mexico_gross_receipts_tax_Jan_July_2025_pub/FeatureServer/33/query` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"name='Eagle Nest'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_nyc_pluto_sales_tax.get",
  "inputs": {
    "where": "name='Eagle Nest'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nyc.gov.

