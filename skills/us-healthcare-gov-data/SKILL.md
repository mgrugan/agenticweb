# HealthCare.gov Data Catalogue

Search the public datasets behind HealthCare.gov (plans, rates, enrolment files).

- **Category:** health
- **Website:** https://data.healthcare.gov/
- **API:** https://data.healthcare.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search HealthCare.gov datasets

`health.us_healthcare_data_catalogue.get` · `GET /api/1/search` · passed 3/3 live tests, ~1368 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fulltext` | yes | string | `"plan"` |

Example:

```json
{
  "action": "health.us_healthcare_data_catalogue.get",
  "inputs": {
    "fulltext": "plan"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.healthcare.gov.

