# open NRW

Open data published by open NRW: search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://open.nrw
- **API:** https://open.nrw/api/3/action
- **robots.txt:** 57 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on open NRW

`government.open_nrw_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~434 ms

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

`government.open_nrw_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~996 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"berufseinpendler-nach-altersgruppen-5-gemeinden-stichtag-bis-2008"` |

Example:

```json
{
  "action": "government.open_nrw_data_dataset.get",
  "inputs": {
    "id": "berufseinpendler-nach-altersgruppen-5-gemeinden-stichtag-bis-2008"
  }
}
```

## Site map

Crawled 1 page(s) on https://open.nrw.

