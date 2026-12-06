# Canada

Open data published by Canada: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://open.canada.ca
- **API:** https://open.canada.ca/data/api/3/action
- **robots.txt:** 73 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on Canada

`government.open_canada_ca_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~2153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.open_canada_ca_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on Canada

`government.open_canada_ca_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"fcdd9416-c1ab-4c98-83a9-6a16d4ff2dcd"` |

Example:

```json
{
  "action": "government.open_canada_ca_data_dataset.get",
  "inputs": {
    "id": "fcdd9416-c1ab-4c98-83a9-6a16d4ff2dcd"
  }
}
```

## Site map

Crawled 1 page(s) on https://open.canada.ca.
Forms found: 1 (1 search).

