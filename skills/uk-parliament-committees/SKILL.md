# UK Parliament Committees

Select committees of the UK Parliament: their inquiries, and the reports and government responses they publish.

- **Category:** government
- **Website:** https://committees-api.parliament.uk/index.html
- **API:** https://committees-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List parliamentary committees

`government.uk_parliament_commit_parliament.list` · `GET /api/Committees` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_commit_parliament.list",
  "inputs": {}
}
```

### Search committee inquiries by topic

`government.uk_parliament_commit_parliament2.list` · `GET /api/CommitteeBusiness` · passed 3/3 live tests, ~1030 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchTerm` | yes | string | `"productivity"` |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_commit_parliament2.list",
  "inputs": {
    "SearchTerm": "productivity"
  }
}
```

### Search committee reports and government responses

`government.uk_parliament_commit_parliament3.list` · `GET /api/Publications` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchTerm` | yes | string | `"consultancy"` |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_commit_parliament3.list",
  "inputs": {
    "SearchTerm": "consultancy"
  }
}
```

## Site map

Crawled 2 page(s) on https://committees-api.parliament.uk.

