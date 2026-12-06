# Global Cyber Alliance

The official website of Global Cyber Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://globalcyberalliance.org
- **API:** https://globalcyberalliance.org/wp-json/wp/v2
- **robots.txt:** 12 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global Cyber Alliance

`social.usnonprofit_globalcy_news.search` · `GET /posts` · passed 3/3 live tests, ~1077 ms

Latest news, announcements and notices published on the official website of Global Cyber Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_globalcy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global Cyber Alliance

`social.usnonprofit_globalcy_pages.search` · `GET /pages` · passed 3/3 live tests, ~879 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global Cyber Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_globalcy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global Cyber Alliance

`social.usnonprofit_globalcy_search.search` · `GET /search` · passed 3/3 live tests, ~1259 ms

Search all news and pages on the official website of Global Cyber Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"organizations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_globalcy_search.search",
  "inputs": {
    "search": "organizations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://globalcyberalliance.org.

