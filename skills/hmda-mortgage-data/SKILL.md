# HMDA Mortgage Lending Data

US mortgage lending figures reported under the Home Mortgage Disclosure Act: loan counts and totals by state and year, and which lenders filed.

- **Category:** finance
- **Website:** https://ffiec.cfpb.gov/documentation/api/data-browser/
- **API:** https://ffiec.cfpb.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lenders that reported mortgages in a state and year

`finance.hmda_mortgage_data_mortgages.list` · `GET /v2/data-browser-api/view/filers` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `years` | yes | string | `"2022"` |
| `states` | yes | string | `"VT"` |

Example:

```json
{
  "action": "finance.hmda_mortgage_data_mortgages.list",
  "inputs": {
    "years": "2022",
    "states": "VT"
  }
}
```

### Details of a mortgage lender by LEI and filing year

`finance.hmda_mortgage_data_lenders.get` · `GET /v2/public/institutions/{lei}/year/{year}` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lei` | yes | string | `"7H6GLXDRUGQFU57RNE97"` |
| `year` | yes | string | `"2022"` |

Example:

```json
{
  "action": "finance.hmda_mortgage_data_lenders.get",
  "inputs": {
    "lei": "7H6GLXDRUGQFU57RNE97",
    "year": "2022"
  }
}
```

### Count and total value of mortgage applications for a state and year

`finance.hmda_mortgage_data_mortgages2.list` · `GET /v2/data-browser-api/view/aggregations` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `states` | yes | string | `"CA"` |
| `years` | yes | string | `"2022"` |
| `actions_taken` | yes | string | `"1"` |

Example:

```json
{
  "action": "finance.hmda_mortgage_data_mortgages2.list",
  "inputs": {
    "states": "CA",
    "years": "2022",
    "actions_taken": "1"
  }
}
```

## Site map

Crawled 3 page(s) on https://ffiec.cfpb.gov.
OpenSearch: https://ffiec.cfpb.gov/documentation/opensearch.xml

