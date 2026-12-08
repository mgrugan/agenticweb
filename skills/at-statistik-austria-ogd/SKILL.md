# Statistics Austria Open Data

Get the description and file links for a Statistics Austria open dataset, such as the consumer price index.

- **Category:** data
- **Website:** https://data.statistik.gv.at/web/
- **API:** https://data.statistik.gv.at
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Dataset description and resources

`data.at_statistik_austria_austria.get` · `GET /ogd/json` · passed 3/3 live tests, ~348 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"OGD_vpi15_VPI_2015_1"` |

Example:

```json
{
  "action": "data.at_statistik_austria_austria.get",
  "inputs": {
    "dataset": "OGD_vpi15_VPI_2015_1"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.statistik.gv.at.

