# UK House of Commons Votes

Results of votes (divisions) in the House of Commons: the latest votes with totals, and how every MP voted on a given division.

- **Category:** government
- **Website:** https://commonsvotes-api.parliament.uk/swagger/ui/index
- **API:** https://commonsvotes-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the most recent Commons votes with their totals

`government.uk_commons_votes_parliament.get` · `GET /data/divisions.json/search` · passed 3/3 live tests, ~383 ms

Example:

```json
{
  "action": "government.uk_commons_votes_parliament.get",
  "inputs": {}
}
```

### Get one vote with how each MP voted

`government.uk_commons_votes_parliament2.get` · `GET /data/division/{divisionId}.json` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `divisionId` | yes | integer | `1924` |

Example:

```json
{
  "action": "government.uk_commons_votes_parliament2.get",
  "inputs": {
    "divisionId": 1924
  }
}
```

## Site map

Crawled 2 page(s) on https://commonsvotes-api.parliament.uk.

