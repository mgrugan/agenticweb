# Latvian Open Data (Enterprise Register)

Latvia's open data portal. Search the Enterprise Register of companies by name or registration number, and find other official datasets such as the insolvency register.

- **Category:** government
- **Website:** https://data.gov.lv/eng/development
- **API:** https://data.gov.lv
- **robots.txt:** 57 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Latvian government datasets

`government.latvia_open_data_datasets.search` · `GET /dati/lv/api/3/action/package_search` · passed 3/3 live tests, ~1254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"maksatnespejas"` |
| `rows` | no | integer | `3` |

Example:

```json
{
  "action": "government.latvia_open_data_datasets.search",
  "inputs": {
    "q": "maksatnespejas",
    "rows": 3
  }
}
```

### Search the Latvian Enterprise Register

`government.latvia_open_data_companies.search` · `GET /dati/lv/api/3/action/datastore_search` · passed 3/3 live tests, ~1084 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"25e80bf3-f107-4ab4-89ef-251b5b9374e9"` |
| `q` | yes | string | `"Latvijas"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "government.latvia_open_data_companies.search",
  "inputs": {
    "resource_id": "25e80bf3-f107-4ab4-89ef-251b5b9374e9",
    "q": "Latvijas",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.gov.lv.

