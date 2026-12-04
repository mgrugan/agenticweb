# JedeSchule German School Directory

A directory of schools across all German federal states, gathered from official state lists: name, address, school type, contact details and coordinates.

- **Category:** education
- **Website:** https://jedeschule.codefor.de/docs
- **API:** https://jedeschule.codefor.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find German schools by state or name

`education.jedeschule_german_sc_schools.list` · `GET /schools/` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | no | string |  |
| `name` | no | string |  |
| `limit` | yes | integer | `5` |
| `skip` | no | integer |  |

Example:

```json
{
  "action": "education.jedeschule_german_sc_schools.list",
  "inputs": {
    "limit": 5
  }
}
```

### Get one German school by id

`education.jedeschule_german_sc_schools.get` · `GET /schools/{schoolId}` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `schoolId` | yes | string | `"BE-01A04"` |

Example:

```json
{
  "action": "education.jedeschule_german_sc_schools.get",
  "inputs": {
    "schoolId": "BE-01A04"
  }
}
```

## Site map

Crawled 1 page(s) on https://jedeschule.codefor.de.

