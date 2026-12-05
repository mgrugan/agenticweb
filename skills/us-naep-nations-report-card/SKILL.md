# NAEP Data Service (The Nation's Report Card)

Get official US National Assessment of Educational Progress results: average scores in maths, reading and other subjects by grade, year, state and student group.

- **Category:** education
- **Website:** https://www.nationsreportcard.gov/api_documentation.aspx
- **API:** https://www.nationsreportcard.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Average NAEP scores for a subject, grade, year and jurisdiction

`education.us_naep_nations_repo_test_results.get` · `GET /Dataservice/GetAdhocData.aspx` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"data"` |
| `subject` | yes | string | `"mathematics"` |
| `grade` | yes | integer | `8` |
| `subscale` | yes | string | `"MRPCM"` |
| `variable` | yes | string | `"TOTAL"` |
| `jurisdiction` | yes | string | `"NP"` |
| `stattype` | yes | string | `"MN:MN"` |
| `Year` | yes | string | `"2019"` |

Example:

```json
{
  "action": "education.us_naep_nations_repo_test_results.get",
  "inputs": {
    "type": "data",
    "subject": "mathematics",
    "grade": 8,
    "subscale": "MRPCM",
    "variable": "TOTAL",
    "jurisdiction": "NP",
    "stattype": "MN:MN",
    "Year": "2019"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nationsreportcard.gov.
Forms found: 8 (6 search).

