# Pittsburgh Opera

The official website of Pittsburgh Opera: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pittsburghopera.org
- **API:** https://pittsburghopera.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pittsburgh Opera

`social.usnonprofit_pittsbur_news.search` · `GET /posts` · passed 3/3 live tests, ~908 ms

Latest news, announcements and notices published on the official website of Pittsburgh Opera, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pittsbur_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pittsburgh Opera

`social.usnonprofit_pittsbur_pages.search` · `GET /pages` · passed 3/3 live tests, ~1174 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pittsburgh Opera.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pittsbur_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pittsburgh Opera

`social.usnonprofit_pittsbur_search.search` · `GET /search` · passed 3/3 live tests, ~857 ms

Search all news and pages on the official website of Pittsburgh Opera and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"repeatedly"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pittsbur_search.search",
  "inputs": {
    "search": "repeatedly",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pittsburghopera.org.
Publishes llms.txt.

