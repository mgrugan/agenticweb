# Orthodox Church in America Romanian Episcopate

The official website of Orthodox Church in America Romanian Episcopate: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://roea.org
- **API:** https://roea.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Orthodox Church in America Romanian Episco…

`social.usnonprofit_roea_news.search` · `GET /posts` · passed 3/3 live tests, ~970 ms

Latest news, announcements and notices published on the official website of Orthodox Church in America Romanian Episcopate, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_roea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Orthodox Church in America Romanian Epi…

`social.usnonprofit_roea_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Orthodox Church in America Romanian Episcopate.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_roea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Orthodox Church in America Roman…

`social.usnonprofit_roea_search.search` · `GET /search` · passed 3/3 live tests, ~1771 ms

Search all news and pages on the official website of Orthodox Church in America Romanian Episcopate and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cleveland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_roea_search.search",
  "inputs": {
    "search": "cleveland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://roea.org.

