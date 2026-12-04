# Hong Kong Government Open Data

Search Hong Kong government data sets, including school lists and locations, enrolment figures and education statistics from the Education Bureau.

- **Category:** government
- **Website:** https://data.gov.hk/en/help/api-spec
- **API:** https://data.gov.hk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Hong Kong government data sets

`government.hong_kong_open_data_datasets.search` · `GET /en-data/api/3/action/package_search` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"school"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "government.hong_kong_open_data_datasets.search",
  "inputs": {
    "q": "school",
    "rows": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://data.gov.hk.
Forms found: 4 (0 search).

