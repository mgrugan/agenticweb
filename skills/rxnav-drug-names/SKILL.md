# RxNav (US National Library of Medicine)

Look up a medicine by name and see its branded and generic products and strengths (RxNorm).

- **Category:** health
- **Website:** https://lhncbc.nlm.nih.gov/RxNav/APIs/
- **API:** https://rxnav.nlm.nih.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Products and strengths for a drug name

`health.rxnav_drug_names_drugs.get` · `GET /REST/drugs.json` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"ibuprofen"` |

Example:

```json
{
  "action": "health.rxnav_drug_names_drugs.get",
  "inputs": {
    "name": "ibuprofen"
  }
}
```

## Site map

Crawled 3 page(s) on https://lhncbc.nlm.nih.gov.
Forms found: 4 (4 search).

