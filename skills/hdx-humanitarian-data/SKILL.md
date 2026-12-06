# Humanitarian Data Exchange (HDX)

Search and read humanitarian datasets: population statistics, administrative boundaries, health facilities and crisis data by country.

- **Category:** data
- **Website:** https://data.humdata.org/faq-devs
- **API:** https://data.humdata.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one dataset with its files

`data.hdx_humanitarian_dat_catalogue.get` · `GET /api/3/action/package_show` · passed 3/3 live tests, ~206 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"cod-ps-ken"` |

Example:

```json
{
  "action": "data.hdx_humanitarian_dat_catalogue.get",
  "inputs": {
    "id": "cod-ps-ken"
  }
}
```

### Search humanitarian datasets

`data.hdx_humanitarian_dat_catalogue.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"population"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "data.hdx_humanitarian_dat_catalogue.search",
  "inputs": {
    "q": "population",
    "rows": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.humdata.org.

