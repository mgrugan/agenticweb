# Arizona Christian School Tuition Organization

The official website of Arizona Christian School Tuition Organization: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://acsto.org
- **API:** https://acsto.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arizona Christian School Tuition Organization

`social.usnonprofit_acsto_news.search` · `GET /posts` · passed 3/3 live tests, ~388 ms

Latest news, announcements and notices published on the official website of Arizona Christian School Tuition Organization, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acsto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arizona Christian School Tuition Organi…

`social.usnonprofit_acsto_pages.search` · `GET /pages` · passed 3/3 live tests, ~1620 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arizona Christian School Tuition Organization.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acsto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arizona Christian School Tuition…

`social.usnonprofit_acsto_search.search` · `GET /search` · passed 3/3 live tests, ~800 ms

Search all news and pages on the official website of Arizona Christian School Tuition Organization and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cornell"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acsto_search.search",
  "inputs": {
    "search": "cornell",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://acsto.org.

