# Find that Charity

UK charities and other nonprofit organisations in one index: look up a charity or company by number, get a charity's latest income and spending, and find organisations by name.

- **Category:** business
- **Website:** https://findthatcharity.uk/api/v1/docs
- **API:** https://findthatcharity.uk
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a UK charity

`business.find_that_charity_charities.get` · `GET /api/v1/charities/{charity_id}` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `charity_id` | yes | string | `"GB-CHC-202918"` |

Example:

```json
{
  "action": "business.find_that_charity_charities.get",
  "inputs": {
    "charity_id": "GB-CHC-202918"
  }
}
```

### Latest reported income and spending of a UK charity

`business.find_that_charity_charities2.get` · `GET /api/v1/charities/{charity_id}/financial/latest` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `charity_id` | yes | string | `"GB-CHC-202918"` |

Example:

```json
{
  "action": "business.find_that_charity_charities2.get",
  "inputs": {
    "charity_id": "GB-CHC-202918"
  }
}
```

### Look up a UK company by Companies House number

`business.find_that_charity_companies.get` · `GET /api/v1/companies/{company_number}` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company_number` | yes | string | `"00445790"` |

Example:

```json
{
  "action": "business.find_that_charity_companies.get",
  "inputs": {
    "company_number": "00445790"
  }
}
```

### Look up any UK nonprofit organisation by org id

`business.find_that_charity_organisations.get` · `GET /api/v1/organisations/{organisation_id}` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `organisation_id` | yes | string | `"GB-CHC-202918"` |

Example:

```json
{
  "action": "business.find_that_charity_organisations.get",
  "inputs": {
    "organisation_id": "GB-CHC-202918"
  }
}
```

### Find organisations by the start of their name

`business.find_that_charity_search.get` · `GET /api/v1/reconcile/suggest/entity` · passed 3/3 live tests, ~695 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"oxfam"` |

Example:

```json
{
  "action": "business.find_that_charity_search.get",
  "inputs": {
    "prefix": "oxfam"
  }
}
```

## Site map

Crawled 3 page(s) on https://findthatcharity.uk.
Forms found: 2 (1 search).
OpenSearch: https://findthatcharity.uk/opensearch.xml

