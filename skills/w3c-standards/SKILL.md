# W3C Web Standards

The World Wide Web Consortium's list of web standards and the groups that write them: look up a specification's title, description and status.

- **Category:** developer
- **Website:** https://api.w3.org/doc
- **API:** https://api.w3.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List W3C specifications

`developer.w3c_standards_standards.list` · `GET /specifications` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `items` | no | integer |  |
| `page` | no | integer |  |

Example:

```json
{
  "action": "developer.w3c_standards_standards.list",
  "inputs": {}
}
```

### List W3C working and interest groups

`developer.w3c_standards_standards2.list` · `GET /groups` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `items` | no | integer |  |

Example:

```json
{
  "action": "developer.w3c_standards_standards2.list",
  "inputs": {}
}
```

### Get one specification by its short name

`developer.w3c_standards_standards.get` · `GET /specifications/{shortname}` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `shortname` | yes | string | `"css-grid-1"` |

Example:

```json
{
  "action": "developer.w3c_standards_standards.get",
  "inputs": {
    "shortname": "css-grid-1"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.w3.org.

