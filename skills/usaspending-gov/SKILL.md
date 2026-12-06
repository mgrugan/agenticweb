# USAspending

Where US federal money goes: each agency's budget and spending, award totals by state, and industry (NAICS) codes.

- **Category:** finance
- **Website:** https://api.usaspending.gov/docs/endpoints
- **API:** https://api.usaspending.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All federal agencies with their budget authority, obligations and outlays

`finance.usaspending_agencies.list` · `GET /api/v2/references/toptier_agencies/` · passed 3/3 live tests, ~7090 ms

Example:

```json
{
  "action": "finance.usaspending_agencies.list",
  "inputs": {}
}
```

### Total federal award amounts received by each state

`finance.usaspending_states.get` · `GET /api/v2/recipient/state/` · passed 3/3 live tests, ~3892 ms

Example:

```json
{
  "action": "finance.usaspending_states.get",
  "inputs": {}
}
```

### Overview of one federal agency

`finance.usaspending_agencies.get` · `GET /api/v2/agency/{toptierCode}/` · passed 3/3 live tests, ~5971 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `toptierCode` | yes | string | `"020"` |

Example:

```json
{
  "action": "finance.usaspending_agencies.get",
  "inputs": {
    "toptierCode": "020"
  }
}
```

### An agency's budget and obligations for each fiscal year

`finance.usaspending_agencies2.get` · `GET /api/v2/agency/{toptierCode}/budgetary_resources/` · passed 3/3 live tests, ~3333 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `toptierCode` | yes | string | `"020"` |

Example:

```json
{
  "action": "finance.usaspending_agencies2.get",
  "inputs": {
    "toptierCode": "020"
  }
}
```

### Look up an industry (NAICS) code and its sub-industries

`finance.usaspending_industries.get` · `GET /api/v2/references/naics/{code}/` · passed 3/3 live tests, ~3410 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"52"` |

Example:

```json
{
  "action": "finance.usaspending_industries.get",
  "inputs": {
    "code": "52"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.usaspending.gov.

