# Georgia Standards of Excellence (CASE)

Georgia's official K-12 academic standards as machine-readable frameworks: list the frameworks for each subject and course and get their details.

- **Category:** education
- **Website:** https://case.georgiastandards.org
- **API:** https://case.georgiastandards.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the published standards frameworks

`education.us_georgia_standards_standards.list` · `GET /ims/case/v1p0/CFDocuments` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.us_georgia_standards_standards.list",
  "inputs": {
    "limit": 5
  }
}
```

### Get the details of one standards framework

`education.us_georgia_standards_standards.get` · `GET /ims/case/v1p0/CFDocuments/{id}` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"00fcf0e2-b9c3-11e7-a4ad-47f36833e889"` |

Example:

```json
{
  "action": "education.us_georgia_standards_standards.get",
  "inputs": {
    "id": "00fcf0e2-b9c3-11e7-a4ad-47f36833e889"
  }
}
```

## Site map

Crawled 1 page(s) on https://case.georgiastandards.org.

