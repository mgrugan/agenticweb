# Travis County, Texas Appraisal Property

Travis Central Appraisal District (Austin) property: owner, situs address, market, appraised and assessed value, taxing entities and deed details.

- **Category:** government
- **Website:** https://traviscad.org/
- **API:** https://gis.traviscountytx.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Travis County properties

`government.us_travis_county_tca_property_tax.get` · `GET /server1/rest/services/Boundaries_and_Jurisdictions/TCAD_Travis_County_Property/MapServer/3/query` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PROP_ID=442453"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_travis_county_tca_property_tax.get",
  "inputs": {
    "where": "PROP_ID=442453",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://traviscad.org.
Forms found: 6 (6 search).

