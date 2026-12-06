# Friends School of Minnesota

The official website of Friends School of Minnesota: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://fsmn.org
- **API:** https://fsmn.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Friends School of Minnesota

`education.usschool_fsmn_news.search` · `GET /posts` · passed 3/3 live tests, ~2933 ms

Latest news, announcements and notices published on the official website of Friends School of Minnesota, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fsmn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Friends School of Minnesota

`education.usschool_fsmn_pages.search` · `GET /pages` · passed 3/3 live tests, ~4514 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Friends School of Minnesota.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fsmn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Friends School of Minnesota

`education.usschool_fsmn_search.search` · `GET /search` · passed 3/3 live tests, ~3232 ms

Search all news and pages on the official website of Friends School of Minnesota and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"environmental"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_fsmn_search.search",
  "inputs": {
    "search": "environmental",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fsmn.org.

