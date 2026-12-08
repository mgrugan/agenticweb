# Clark County, Washington Taxlots

Clark County (Vancouver, WA) taxlots: market land, building and total value, taxable value, tax code, tax status, building size and year built.

- **Category:** government
- **Website:** https://gis.clark.wa.gov/
- **API:** https://gis.clark.wa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Clark County taxlots

`government.us_clark_county_wa_t_property_tax.get` · `GET /arcgisfed/rest/services/ClarkView_Public/TaxlotsPublic/MapServer/0/query` · passed 3/3 live tests, ~251 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"Prop_id=986026089"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_clark_county_wa_t_property_tax.get",
  "inputs": {
    "where": "Prop_id=986026089",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.clark.wa.gov.
Forms found: 4 (3 search).

