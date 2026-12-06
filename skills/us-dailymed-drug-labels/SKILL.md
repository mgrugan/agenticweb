# DailyMed (NLM drug labels)

Look up US drug labels (structured product labels) by drug name, list drug names and NDC codes from the National Library of Medicine.

- **Category:** health
- **Website:** https://dailymed.nlm.nih.gov/dailymed/app-support-web-services.cfm
- **API:** https://dailymed.nlm.nih.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List National Drug Codes

`health.us_dailymed_drug_lab_drugs.get` · `GET /dailymed/services/v2/ndcs.json` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "health.us_dailymed_drug_lab_drugs.get",
  "inputs": {
    "pagesize": 5
  }
}
```

### Find drug labels (SPLs) by drug name

`health.us_dailymed_drug_lab_drugs2.get` · `GET /dailymed/services/v2/spls.json` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `drug_name` | yes | string | `"atorvastatin"` |
| `pagesize` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "health.us_dailymed_drug_lab_drugs2.get",
  "inputs": {
    "drug_name": "atorvastatin",
    "pagesize": 5
  }
}
```

### List drug names matching a prefix

`health.us_dailymed_drug_lab_drugs3.get` · `GET /dailymed/services/v2/drugnames.json` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `drug_name` | yes | string | `"atorva"` |
| `pagesize` | yes | integer | `5` |

Example:

```json
{
  "action": "health.us_dailymed_drug_lab_drugs3.get",
  "inputs": {
    "drug_name": "atorva",
    "pagesize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://dailymed.nlm.nih.gov.
Forms found: 6 (5 search).

