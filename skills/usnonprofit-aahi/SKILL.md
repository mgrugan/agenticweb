# Access to Advanced Health Institute

The official website of Access to Advanced Health Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aahi.org
- **API:** https://www.aahi.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Access to Advanced Health Institute

`social.usnonprofit_aahi_news.search` · `GET /posts` · passed 3/3 live tests, ~3812 ms

Latest news, announcements and notices published on the official website of Access to Advanced Health Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aahi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Access to Advanced Health Institute

`social.usnonprofit_aahi_pages.search` · `GET /pages` · passed 3/3 live tests, ~3199 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Access to Advanced Health Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aahi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Access to Advanced Health Institute

`social.usnonprofit_aahi_search.search` · `GET /search` · passed 3/3 live tests, ~3082 ms

Search all news and pages on the official website of Access to Advanced Health Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"relocation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aahi_search.search",
  "inputs": {
    "search": "relocation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aahi.org.

