# Common Standards Project (US academic standards)

Browse the academic standards of every US state and many organisations (Common Core, NGSS, state standards): list jurisdictions, the standard sets each has by subject and grade, and the full text of each standard.

- **Category:** education
- **Website:** https://commonstandardsproject.com/developers
- **API:** https://api.commonstandardsproject.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List states and organisations that publish standards

`education.us_common_standards_standards.list` · `GET /api/v1/jurisdictions` · passed 3/3 live tests, ~131 ms

Example:

```json
{
  "action": "education.us_common_standards_standards.list",
  "inputs": {}
}
```

### List the standard sets (subject and grade) of a state or organisation

`education.us_common_standards_standards.get` · `GET /api/v1/jurisdictions/{jurisdictionId}` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `jurisdictionId` | yes | string | `"67810E9EF6944F9383DCC602A3484C23"` |

Example:

```json
{
  "action": "education.us_common_standards_standards.get",
  "inputs": {
    "jurisdictionId": "67810E9EF6944F9383DCC602A3484C23"
  }
}
```

### Get every standard in a standard set, with codes and full text

`education.us_common_standards_standards2.get` · `GET /api/v1/standard_sets/{standardSetId}` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `standardSetId` | yes | string | `"67810E9EF6944F9383DCC602A3484C23_D10003FB_grade-01"` |

Example:

```json
{
  "action": "education.us_common_standards_standards2.get",
  "inputs": {
    "standardSetId": "67810E9EF6944F9383DCC602A3484C23_D10003FB_grade-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://commonstandardsproject.com.

