# Open Collective Funding

See how much money a community-funded project has raised on Open Collective, its yearly income and backer count, and which companies sponsor it.

- **Category:** business
- **Website:** https://docs.opencollective.com/help/contributing/development/api
- **API:** https://opencollective.com
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Balance, yearly income and number of backers of a project (amounts in cents)

`business.open_collective_funding.get` · `GET /{slug}.json` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `slug` | yes | string | `"webpack"` |

Example:

```json
{
  "action": "business.open_collective_funding.get",
  "inputs": {
    "slug": "webpack"
  }
}
```

### Companies and organisations backing a project, with amounts donated

`business.open_collective_sponsors.get` · `GET /{slug}/members/organizations.json` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `slug` | yes | string | `"webpack"` |
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "business.open_collective_sponsors.get",
  "inputs": {
    "slug": "webpack",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.opencollective.com.

