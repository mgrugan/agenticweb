# National Leadership Roundtable on Church Management

The official website of National Leadership Roundtable on Church Management: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://leadershiproundtable.org
- **API:** https://leadershiproundtable.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Leadership Roundtable on Church M…

`social.usnonprofit_leadersh_news.search` · `GET /posts` · passed 3/3 live tests, ~2022 ms

Latest news, announcements and notices published on the official website of National Leadership Roundtable on Church Management, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_leadersh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Leadership Roundtable on Churc…

`social.usnonprofit_leadersh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1398 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Leadership Roundtable on Church Management.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_leadersh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Leadership Roundtable o…

`social.usnonprofit_leadersh_search.search` · `GET /search` · passed 3/3 live tests, ~1320 ms

Search all news and pages on the official website of National Leadership Roundtable on Church Management and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"relationship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_leadersh_search.search",
  "inputs": {
    "search": "relationship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://leadershiproundtable.org.
Publishes llms.txt.

