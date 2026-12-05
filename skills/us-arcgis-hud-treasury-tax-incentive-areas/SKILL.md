# ArcGIS Online: HUD Housing Tax Credit Areas and Texas Sales Tax

Hosted federal and state layers: Opportunity Zone tracts, Low-Income Housing Tax Credit properties, Qualified Census Tracts, FDIC minority depository institutions and the Texas Comptroller's list of cities that levy sales tax.

- **Category:** government
- **Website:** https://hudgis-hud.opendata.arcgis.com/
- **API:** https://services.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Check whether a census tract is a federal Opportunity Zone

`government.us_arcgis_hud_treasu_tax_incentives.get` · `GET /VTyQ9soqVukalItT/arcgis/rest/services/Opportunity_Zones/FeatureServer/13/query` · passed 3/3 live tests, ~385 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"GEOID10='51019050100'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_hud_treasu_tax_incentives.get",
  "inputs": {
    "where": "GEOID10='51019050100'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Low-Income Housing Tax Credit properties

`government.us_arcgis_hud_treasu_tax_incentives2.get` · `GET /VTyQ9soqVukalItT/arcgis/rest/services/LIHTC/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PROJ_ST='AK' AND PROJ_CTY='ANCHORAGE'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_hud_treasu_tax_incentives2.get",
  "inputs": {
    "where": "PROJ_ST='AK' AND PROJ_CTY='ANCHORAGE'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Check whether a tract is a LIHTC Qualified Census Tract

`government.us_arcgis_hud_treasu_tax_incentives3.get` · `GET /VTyQ9soqVukalItT/arcgis/rest/services/QUALIFIED_CENSUS_TRACTS_2026/FeatureServer/0/query` · passed 3/3 live tests, ~429 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"GEOID='06001433500'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_hud_treasu_tax_incentives3.get",
  "inputs": {
    "where": "GEOID='06001433500'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FDIC minority depository institutions

`government.us_arcgis_hud_treasu_banks.get` · `GET /VTyQ9soqVukalItT/arcgis/rest/services/FDIC_Minority_Depositories/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='AL'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_hud_treasu_banks.get",
  "inputs": {
    "where": "STATE='AL'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Texas cities that collect local sales tax

`government.us_arcgis_hud_treasu_sales_tax.get` · `GET /8BKVd7DzccTE7TwW/arcgis/rest/services/Sales_Tax_Boundaries/FeatureServer/1/query` · passed 3/3 live tests, ~491 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"City_Name='Spur'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arcgis_hud_treasu_sales_tax.get",
  "inputs": {
    "where": "City_Name='Spur'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://hudgis-hud.opendata.arcgis.com.

