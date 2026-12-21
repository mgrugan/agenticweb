# IETF Datatracker

The Internet Engineering Task Force's record of internet standards work: drafts and RFCs by name, and the working groups that produce them.

- **Category:** developer
- **Website:** https://datatracker.ietf.org/api/
- **API:** https://datatracker.ietf.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search internet drafts and RFCs by name

`developer.ietf_datatracker_standards.get` · `GET /api/v1/doc/document/` · passed 3/3 live tests, ~211 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name__contains` | yes | string | `"oauth"` |
| `format` | yes | string | `"json"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.ietf_datatracker_standards.get",
  "inputs": {
    "name__contains": "oauth",
    "format": "json",
    "limit": 5
  }
}
```

### Get a working group by its short name

`developer.ietf_datatracker_standards2.get` · `GET /api/v1/group/group/` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `acronym` | yes | string | `"oauth"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "developer.ietf_datatracker_standards2.get",
  "inputs": {
    "acronym": "oauth",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://datatracker.ietf.org.
Forms found: 1 (0 search).

