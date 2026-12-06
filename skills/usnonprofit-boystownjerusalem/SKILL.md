# Boys Town Jerusalem Foundation of America

The official website of Boys Town Jerusalem Foundation of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://boystownjerusalem.org
- **API:** https://boystownjerusalem.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boys Town Jerusalem Foundation of America

`social.usnonprofit_boystown_news.search` · `GET /posts` · passed 3/3 live tests, ~1315 ms

Latest news, announcements and notices published on the official website of Boys Town Jerusalem Foundation of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_boystown_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boys Town Jerusalem Foundation of America

`social.usnonprofit_boystown_pages.search` · `GET /pages` · passed 3/3 live tests, ~1983 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boys Town Jerusalem Foundation of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_boystown_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boys Town Jerusalem Foundation o…

`social.usnonprofit_boystown_search.search` · `GET /search` · passed 3/3 live tests, ~1454 ms

Search all news and pages on the official website of Boys Town Jerusalem Foundation of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"emotional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_boystown_search.search",
  "inputs": {
    "search": "emotional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://boystownjerusalem.org.

