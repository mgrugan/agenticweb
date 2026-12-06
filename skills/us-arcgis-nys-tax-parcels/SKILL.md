# New York State Tax Parcels (ArcGIS)

Public tax parcel records for New York State counties: address, property class, land and total assessed value, full market value, year built and school district.

- **Category:** government
- **Website:** https://gis.ny.gov/parcels
- **API:** https://services6.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find New York tax parcels

`government.us_arcgis_nys_tax_pa_property_tax.get` · `GET /EbVsqZ18sv1kVJ3k/arcgis/rest/services/NYS_Tax_Parcels_Public/FeatureServer/1/query` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"COUNTY_NAME='Albany'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_nys_tax_pa_property_tax.get",
  "inputs": {
    "where": "COUNTY_NAME='Albany'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SBA HUBZone qualified census tracts (2023)

`government.us_arcgis_nys_tax_pa_tax_incentives.get` · `GET /BAJNi3EgCdtQ1BCG/arcgis/rest/services/HUB_Zone_2023/FeatureServer/0/query` · passed 3/3 live tests, ~280 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"GEOID='01125011600'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_nys_tax_pa_tax_incentives.get",
  "inputs": {
    "where": "GEOID='01125011600'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.ny.gov.

