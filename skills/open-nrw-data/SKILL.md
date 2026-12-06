# open NRW

Open data published by open NRW: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://open.nrw
- **API:** https://open.nrw/api/3/action
- **robots.txt:** 57 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on open NRW

`government.open_nrw_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~356 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.open_nrw_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on open NRW

`government.open_nrw_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~237 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"15ebd7c9-523a-487f-961f-9621f08f23e1"` |

Example:

```json
{
  "action": "government.open_nrw_data_dataset.get",
  "inputs": {
    "id": "15ebd7c9-523a-487f-961f-9621f08f23e1"
  }
}
```

## Site map

Crawled 1 page(s) on https://open.nrw.

