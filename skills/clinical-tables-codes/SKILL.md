# NLM Clinical Table Search

Autocomplete-style lookups for medical code sets: ICD-10-CM diagnosis codes, medical conditions and US healthcare organisations by NPI.

- **Category:** health
- **Website:** https://clinicaltables.nlm.nih.gov/
- **API:** https://clinicaltables.nlm.nih.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find medical conditions by name

`health.clinical_tables_code_conditions.get` · `GET /api/conditions/v3/search` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `terms` | yes | string | `"asthma"` |
| `maxList` | no | integer |  |

Example:

```json
{
  "action": "health.clinical_tables_code_conditions.get",
  "inputs": {
    "terms": "asthma"
  }
}
```

### Find US healthcare organisations and their NPI

`health.clinical_tables_code_npi.get` · `GET /api/npi_org/v3/search` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `terms` | yes | string | `"mayo"` |
| `maxList` | no | integer |  |

Example:

```json
{
  "action": "health.clinical_tables_code_npi.get",
  "inputs": {
    "terms": "mayo"
  }
}
```

### Find ICD-10-CM codes by code or diagnosis name

`health.clinical_tables_code_icd10.get` · `GET /api/icd10cm/v3/search` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `terms` | yes | string | `"diabetes"` |
| `sf` | yes | string | `"code,name"` |
| `maxList` | no | integer |  |

Example:

```json
{
  "action": "health.clinical_tables_code_icd10.get",
  "inputs": {
    "terms": "diabetes",
    "sf": "code,name"
  }
}
```

## Site map

Crawled 3 page(s) on https://clinicaltables.nlm.nih.gov.
Forms found: 20 (0 search).

