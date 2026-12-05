# Florida Statewide Parcels (Department of Revenue)

Florida Department of Revenue's statewide parcel tax roll: just value, assessed and taxable values, land value, use code, owner and last sale price for every county.

- **Category:** government
- **Website:** https://floridarevenue.com/property/Pages/DataPortal_RequestAssessmentRollGISData.aspx
- **API:** https://services9.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Florida parcels on the tax roll

`government.us_arcgis_florida_st_property_tax.get` · `GET /Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0/query` · passed 3/3 live tests, ~1507 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PARCELNO='07702-000-000'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_florida_st_property_tax.get",
  "inputs": {
    "where": "PARCELNO='07702-000-000'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://floridarevenue.com.
Forms found: 3 (0 search).

