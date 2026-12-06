# Scottish Parliament Open Data

Scottish Parliament data: all bills introduced, MSPs past and present, and the political parties.

- **Category:** government
- **Website:** https://data.parliament.scot/
- **API:** https://data.parliament.scot
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all bills introduced in the Scottish Parliament

`government.scottish_parliament_legislation.list` · `GET /api/Bills` · passed 3/3 live tests, ~141 ms

Example:

```json
{
  "action": "government.scottish_parliament_legislation.list",
  "inputs": {}
}
```

### List Members of the Scottish Parliament, past and present

`government.scottish_parliament_parliament.list` · `GET /api/members` · passed 3/3 live tests, ~140 ms

Example:

```json
{
  "action": "government.scottish_parliament_parliament.list",
  "inputs": {}
}
```

### List political parties in the Scottish Parliament

`government.scottish_parliament_parliament2.list` · `GET /api/parties` · passed 3/3 live tests, ~194 ms

Example:

```json
{
  "action": "government.scottish_parliament_parliament2.list",
  "inputs": {}
}
```

## Site map

Crawled 2 page(s) on https://data.parliament.scot.

