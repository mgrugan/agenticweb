# Israel CBS Price Indices

Israel's Central Bureau of Statistics price indices: read the consumer price index and uplift an amount between two dates for indexation clauses.

- **Category:** government
- **Website:** https://www.cbs.gov.il/en/Pages/Api-interface.aspx
- **API:** https://api.cbs.gov.il
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent values of a price index

`government.israel_cbs_price_ind_inflation.get` · `GET /index/data/price` · passed 3/3 live tests, ~425 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `120010` |
| `format` | yes | string | `"json"` |
| `download` | yes | boolean | `false` |
| `last` | no | integer |  |
| `lang` | no | string |  |

Example:

```json
{
  "action": "government.israel_cbs_price_ind_inflation.get",
  "inputs": {
    "id": 120010,
    "format": "json",
    "download": false
  }
}
```

### Uplift an amount by a price index between two dates

`government.israel_cbs_price_ind_inflation2.get` · `GET /index/data/calculator/{id}` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `120010` |
| `value` | yes | number | `100` |
| `date` | yes | string | `"01-01-2020"` |
| `toDate` | yes | string | `"01-01-2024"` |
| `format` | yes | string | `"json"` |
| `download` | yes | boolean | `false` |

Example:

```json
{
  "action": "government.israel_cbs_price_ind_inflation2.get",
  "inputs": {
    "id": 120010,
    "value": 100,
    "date": "01-01-2020",
    "toDate": "01-01-2024",
    "format": "json",
    "download": false
  }
}
```

## Site map

Crawled 3 page(s) on https://www.cbs.gov.il.
Forms found: 2 (0 search).

