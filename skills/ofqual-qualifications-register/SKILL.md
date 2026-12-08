# Ofqual Register of Regulated Qualifications

Check any regulated qualification in England and Northern Ireland (GCSEs, A levels, vocational awards): its level, awarding organisation, guided learning hours and whether it is still available. Also look up awarding organisations.

- **Category:** education
- **Website:** https://register.ofqual.gov.uk/
- **API:** https://register-api.ofqual.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one qualification by its qualification number

`education.ofqual_qualification_qualifications.get` · `GET /api/Qualifications/{number}` · passed 3/3 live tests, ~1440 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `number` | yes | string | `"60147003"` |

Example:

```json
{
  "action": "education.ofqual_qualification_qualifications.get",
  "inputs": {
    "number": "60147003"
  }
}
```

### Get one awarding organisation by recognition number

`education.ofqual_qualification_organisations.get` · `GET /api/Organisations/{recognitionNumber}` · passed 3/3 live tests, ~1269 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `recognitionNumber` | yes | string | `"RN5133"` |

Example:

```json
{
  "action": "education.ofqual_qualification_organisations.get",
  "inputs": {
    "recognitionNumber": "RN5133"
  }
}
```

### Search regulated qualifications by title

`education.ofqual_qualification_qualifications.search` · `GET /api/Qualifications` · passed 3/3 live tests, ~809 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"GCSE Mathematics"` |
| `limit` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.ofqual_qualification_qualifications.search",
  "inputs": {
    "search": "GCSE Mathematics",
    "limit": 5
  }
}
```

### Search recognised awarding organisations (exam boards)

`education.ofqual_qualification_organisations.search` · `GET /api/Organisations` · passed 3/3 live tests, ~672 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pearson"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "education.ofqual_qualification_organisations.search",
  "inputs": {
    "search": "pearson",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://register.ofqual.gov.uk.

