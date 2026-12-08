# WorldPop Population Data Catalogue

Find gridded population datasets for any country and year, with download links and citation, for sampling frames and population denominators.

- **Category:** data
- **Website:** https://www.worldpop.org/sdi/introapi/
- **API:** https://hub.worldpop.org
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List WorldPop data categories

`data.worldpop_data_catalo_datasets.get` · `GET /rest/data` · passed 3/3 live tests, ~346 ms

Example:

```json
{
  "action": "data.worldpop_data_catalo_datasets.get",
  "inputs": {}
}
```

### List population datasets for a country

`data.worldpop_data_catalo_population.get` · `GET /rest/data/pop/wpgp` · passed 3/3 live tests, ~487 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `iso3` | yes | string | `"KEN"` |

Example:

```json
{
  "action": "data.worldpop_data_catalo_population.get",
  "inputs": {
    "iso3": "KEN"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.worldpop.org.

