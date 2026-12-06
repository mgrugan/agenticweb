# Global Alliance for Incinerator Alternatives

The official website of Global Alliance for Incinerator Alternatives: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.no-burn.org
- **API:** https://www.no-burn.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global Alliance for Incinerator Alternatives

`social.usnonprofit_no_burn_news.search` · `GET /posts` · passed 3/3 live tests, ~1775 ms

Latest news, announcements and notices published on the official website of Global Alliance for Incinerator Alternatives, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_no_burn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global Alliance for Incinerator Alterna…

`social.usnonprofit_no_burn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1174 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global Alliance for Incinerator Alternatives.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_no_burn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global Alliance for Incinerator …

`social.usnonprofit_no_burn_search.search` · `GET /search` · passed 3/3 live tests, ~1508 ms

Search all news and pages on the official website of Global Alliance for Incinerator Alternatives and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"multilateralism"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_no_burn_search.search",
  "inputs": {
    "search": "multilateralism",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.no-burn.org.
Publishes llms.txt.

