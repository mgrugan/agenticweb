# Educational Concerns for Hunger Organization

The official website of Educational Concerns for Hunger Organization: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://echonet.org
- **API:** https://echonet.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Educational Concerns for Hunger Organiz…

`social.usnonprofit_echonet_pages.search` · `GET /pages` · passed 3/3 live tests, ~2016 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Educational Concerns for Hunger Organization.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_echonet_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Educational Concerns for Hunger …

`social.usnonprofit_echonet_search.search` · `GET /search` · passed 3/3 live tests, ~2786 ms

Search all news and pages on the official website of Educational Concerns for Hunger Organization and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"echocommunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_echonet_search.search",
  "inputs": {
    "search": "echocommunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://echonet.org.

## Not used

- `/posts`: failed live test: timeout

