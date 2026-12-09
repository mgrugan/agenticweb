# UK Parliament Written Questions and Statements

Written questions MPs and Lords ask government departments, with the answers, and written ministerial statements. Search by topic to see what a department has said on the record.

- **Category:** government
- **Website:** https://questions-statements-api.parliament.uk/index.html
- **API:** https://questions-statements-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search written parliamentary questions and their answers

`government.uk_parliament_writte_parliament.list` · `GET /api/writtenquestions/questions` · passed 3/3 live tests, ~2279 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchTerm` | yes | string | `"consultancy"` |
| `take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_writte_parliament.list",
  "inputs": {
    "searchTerm": "consultancy"
  }
}
```

### Search written ministerial statements

`government.uk_parliament_writte_parliament2.list` · `GET /api/writtenstatements/statements` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchTerm` | yes | string | `"procurement"` |
| `take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_writte_parliament2.list",
  "inputs": {
    "searchTerm": "procurement"
  }
}
```

## Site map

Crawled 1 page(s) on https://questions-statements-api.parliament.uk.

