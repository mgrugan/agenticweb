# Goodman Jewish Family Service of Broward County

The official website of Goodman Jewish Family Service of Broward County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jfsbroward.org
- **API:** https://www.jfsbroward.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Goodman Jewish Family Service of Broward C…

`social.usnonprofit_jfsbrowa_news.search` · `GET /posts` · passed 3/3 live tests, ~914 ms

Latest news, announcements and notices published on the official website of Goodman Jewish Family Service of Broward County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfsbrowa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Goodman Jewish Family Service of Browar…

`social.usnonprofit_jfsbrowa_pages.search` · `GET /pages` · passed 3/3 live tests, ~840 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Goodman Jewish Family Service of Broward County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfsbrowa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Goodman Jewish Family Service of…

`social.usnonprofit_jfsbrowa_search.search` · `GET /search` · passed 3/3 live tests, ~1199 ms

Search all news and pages on the official website of Goodman Jewish Family Service of Broward County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"leadership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jfsbrowa_search.search",
  "inputs": {
    "search": "leadership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jfsbroward.org.
Publishes llms.txt.

