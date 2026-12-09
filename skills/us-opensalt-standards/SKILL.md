# OpenSALT Standards Frameworks

An open repository of US competency and standards frameworks in the IMS CASE format, including state standards and career-readiness frameworks.

- **Category:** education
- **Website:** https://opensalt.net
- **API:** https://opensalt.net
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the published standards frameworks

`education.us_opensalt_standard_standards.list` · `GET /ims/case/v1p0/CFDocuments` · passed 3/3 live tests, ~463 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "education.us_opensalt_standard_standards.list",
  "inputs": {
    "limit": 5
  }
}
```

### Get the details of one standards framework

`education.us_opensalt_standard_standards.get` · `GET /ims/case/v1p0/CFDocuments/{id}` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"c5fb0812-d7cb-11e8-824f-0242ac160002"` |

Example:

```json
{
  "action": "education.us_opensalt_standard_standards.get",
  "inputs": {
    "id": "c5fb0812-d7cb-11e8-824f-0242ac160002"
  }
}
```

## Site map

Crawled 3 page(s) on https://opensalt.net.
Forms found: 1 (0 search).

