# Our Kids

The official website of Our Kids: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ourkidscenter.com
- **API:** https://ourkidscenter.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Our Kids

`social.usnonprofit_ourkidsc_news.search` · `GET /posts` · passed 3/3 live tests, ~1097 ms

Latest news, announcements and notices published on the official website of Our Kids, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ourkidsc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Our Kids

`social.usnonprofit_ourkidsc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1463 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Our Kids.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ourkidsc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Our Kids

`social.usnonprofit_ourkidsc_search.search` · `GET /search` · passed 3/3 live tests, ~1463 ms

Search all news and pages on the official website of Our Kids and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"winners"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ourkidsc_search.search",
  "inputs": {
    "search": "winners",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ourkidscenter.com.

