# Texas Essential Knowledge and Skills (TEKS, CASE)

The Texas Education Agency's official curriculum standards (TEKS) as machine-readable frameworks: list the subject frameworks and get their details.

- **Category:** education
- **Website:** https://teks.texasgateway.org
- **API:** https://teks.texasgateway.org
- **robots.txt:** 40 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the published standards frameworks

`education.us_texas_teks_case_standards.list` · `GET /ims/case/v1p0/CFDocuments` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.us_texas_teks_case_standards.list",
  "inputs": {
    "limit": 5
  }
}
```

### Get the details of one standards framework

`education.us_texas_teks_case_standards.get` · `GET /ims/case/v1p0/CFDocuments/{id}` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"c22d9405-c1f7-51e6-9883-b3c807e67e6c"` |

Example:

```json
{
  "action": "education.us_texas_teks_case_standards.get",
  "inputs": {
    "id": "c22d9405-c1f7-51e6-9883-b3c807e67e6c"
  }
}
```

## Site map

Crawled 3 page(s) on https://teks.texasgateway.org.
Forms found: 2 (0 search).

