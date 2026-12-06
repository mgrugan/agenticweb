# data.cityoforlando.net

Open data published by data.cityoforlando.net: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cityoforlando.net
- **API:** https://data.cityoforlando.net
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### OPD Officer-Involved Shootings

`government.data_cityoforlando_d_top2.get` · `GET /resource/6kz6-6c7n.json` · passed 3/3 live tests, ~224 ms

This Data includes all officer-involved shootings since 2009. Transparency is a priority for the Orlando Police Department and we will continue to include more information in this Dataset. Starting in 2014 all officer-involved shooting investigations are reviewed by the State Attorney's Office. A link to the State Attorney's review letter is provided for investigations that ar…

Example:

```json
{
  "action": "government.data_cityoforlando_d_top2.get",
  "inputs": {}
}
```

### Business Tax Receipts

`government.data_cityoforlando_d_top3.get` · `GET /resource/7388-4re5.json` · passed 3/3 live tests, ~401 ms

This data set includes all business tax receipts issued by Permitting Services since 2010. The Business Tax Receipts because they are operating multiple types of businesses. For more information visit CityofOrlando.net/permits Disclaimer: The data is derived from the Economic Development Platform, we acknowledge there is always the possibility of mechanical or human error. The…

Example:

```json
{
  "action": "government.data_cityoforlando_d_top3.get",
  "inputs": {}
}
```

### City Owned Vacant Lots

`government.data_cityoforlando_d_top4.get` · `GET /resource/bkpt-5h2w.json` · passed 3/3 live tests, ~231 ms

Example:

```json
{
  "action": "government.data_cityoforlando_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cityoforlando.net

`government.data_cityoforlando_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cityoforlando.net"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cityoforlando_d_datasets.search",
  "inputs": {
    "domains": "data.cityoforlando.net",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cityoforlando.net.
Forms found: 2 (2 search).
OpenSearch: https://data.cityoforlando.net/opensearch.xml

## Not used

- `/resource/ryhf-m453.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

