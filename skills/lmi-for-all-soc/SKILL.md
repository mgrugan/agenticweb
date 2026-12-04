# LMI for All (UK occupations and pay)

Match a job title to its UK SOC 2020 occupation code, read the official description, and get estimated weekly pay and workforce projections for that occupation.

- **Category:** data
- **Website:** https://api.lmiforall.org.uk/
- **API:** https://api.lmiforall.org.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find SOC occupation codes by job title

`data.lmi_for_all_soc_soc.search` · `GET /api/v1/soc/search` · passed 3/3 live tests, ~335 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"analyst"` |

Example:

```json
{
  "action": "data.lmi_for_all_soc_soc.search",
  "inputs": {
    "q": "analyst"
  }
}
```

### Get the description of a SOC occupation code

`data.lmi_for_all_soc_soc.get` · `GET /api/v1/soc/code/{soc}` · passed 3/3 live tests, ~346 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_soc_soc.get",
  "inputs": {
    "soc": 2423
  }
}
```

### Get estimated weekly pay for an occupation

`data.lmi_for_all_soc_pay.get` · `GET /api/v1/ashe/estimatePay` · passed 3/3 live tests, ~338 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_soc_pay.get",
  "inputs": {
    "soc": 2423
  }
}
```

## Site map

Crawled 1 page(s) on https://api.lmiforall.org.uk.
Forms found: 1 (0 search).

