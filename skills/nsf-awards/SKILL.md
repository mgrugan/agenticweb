# US National Science Foundation Awards

NSF grant awards: search by keyword or recipient and read an award's amount, dates and recipient, for grant confirmations.

- **Category:** government
- **Website:** https://resources.research.gov/common/webapi/awardapisearch-v1.htm
- **API:** https://api.nsf.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search NSF grant awards

`government.nsf_awards_grants.search` · `GET /services/v1/awards.json` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | no | string |  |
| `rpp` | no | integer |  |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "government.nsf_awards_grants.search",
  "inputs": {}
}
```

### Get one NSF award

`government.nsf_awards_grants.get` · `GET /services/v1/awards/{id}.json` · passed 3/3 live tests, ~300 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"2334628"` |

Example:

```json
{
  "action": "government.nsf_awards_grants.get",
  "inputs": {
    "id": "2334628"
  }
}
```

## Site map

Crawled 2 page(s) on https://resources.research.gov.

