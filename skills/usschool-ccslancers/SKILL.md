# Cambridge Christian School

The official website of Cambridge Christian School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ccslancers.com
- **API:** https://www.ccslancers.com/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cambridge Christian School

`education.usschool_ccslancers_news.search` · `GET /posts` · passed 3/3 live tests, ~994 ms

Latest news, announcements and notices published on the official website of Cambridge Christian School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ccslancers_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cambridge Christian School

`education.usschool_ccslancers_search.search` · `GET /search` · passed 3/3 live tests, ~1557 ms

Search all news and pages on the official website of Cambridge Christian School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_ccslancers_search.search",
  "inputs": {
    "search": "celebrating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ccslancers.com.

## Not used

- `/pages`: failed live test: HTTP 503

