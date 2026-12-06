# UK Parliament Register of Members' Interests

The financial interests MPs have declared: outside employment and earnings, donations, gifts, shareholdings and visits.

- **Category:** government
- **Website:** https://interests-api.parliament.uk/index.html
- **API:** https://interests-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List registered interests, newest first

`government.uk_parliament_regist_parliament.list` · `GET /api/v1/Interests` · passed 3/3 live tests, ~2322 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Take` | no | integer |  |
| `MemberId` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_regist_parliament.list",
  "inputs": {}
}
```

### List the categories of interest MPs must register

`government.uk_parliament_regist_parliament2.list` · `GET /api/v1/Categories` · passed 3/3 live tests, ~296 ms

Example:

```json
{
  "action": "government.uk_parliament_regist_parliament2.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://interests-api.parliament.uk.

