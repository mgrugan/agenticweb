# LMI for All (UK Labour Market Information)

UK government labour market data by occupation: typical pay and hours, job descriptions and required qualifications, unemployment rates and employment forecasts.

- **Category:** data
- **Website:** https://api.lmiforall.org.uk/
- **API:** https://api.lmiforall.org.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find occupations and their SOC codes by job title

`data.lmi_for_all_occupations.search` · `GET /api/v1/soc/search` · passed 3/3 live tests, ~315 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"consultant"` |

Example:

```json
{
  "action": "data.lmi_for_all_occupations.search",
  "inputs": {
    "q": "consultant"
  }
}
```

### Get an occupation's description, tasks and qualifications

`data.lmi_for_all_occupations.get` · `GET /api/v1/soc/code/{soc}` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_occupations.get",
  "inputs": {
    "soc": 2423
  }
}
```

### Estimate typical weekly pay for an occupation

`data.lmi_for_all_pay.get` · `GET /api/v1/ashe/estimatePay` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_pay.get",
  "inputs": {
    "soc": 2423
  }
}
```

### Estimate typical weekly hours for an occupation

`data.lmi_for_all_hours.list` · `GET /api/v1/ashe/estimateHours` · passed 3/3 live tests, ~270 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_hours.list",
  "inputs": {
    "soc": 2423
  }
}
```

### Get the forecast number of people employed in an occupation by year

`data.lmi_for_all_forecast.get` · `GET /api/v1/wf/predict` · passed 3/3 live tests, ~198 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `soc` | yes | integer | `2423` |

Example:

```json
{
  "action": "data.lmi_for_all_forecast.get",
  "inputs": {
    "soc": 2423
  }
}
```

## Site map

Crawled 1 page(s) on https://api.lmiforall.org.uk.
Forms found: 1 (0 search).

