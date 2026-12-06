# Light Work

The official website of Light Work: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lightwork.org
- **API:** https://www.lightwork.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Light Work

`social.usnonprofit_lightwor_news.search` · `GET /posts` · passed 3/3 live tests, ~3142 ms

Latest news, announcements and notices published on the official website of Light Work, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lightwor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Light Work

`social.usnonprofit_lightwor_pages.search` · `GET /pages` · passed 3/3 live tests, ~3443 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Light Work.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lightwor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Light Work

`social.usnonprofit_lightwor_search.search` · `GET /search` · passed 3/3 live tests, ~3018 ms

Search all news and pages on the official website of Light Work and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announcing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lightwor_search.search",
  "inputs": {
    "search": "announcing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lightwork.org.
Publishes llms.txt.

