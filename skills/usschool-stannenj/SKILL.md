# St. Anne School

The official website of St. Anne School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://stannenj.com
- **API:** https://stannenj.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Anne School

`education.usschool_stannenj_news.search` · `GET /posts` · passed 3/3 live tests, ~1472 ms

Latest news, announcements and notices published on the official website of St. Anne School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_stannenj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Anne School

`education.usschool_stannenj_search.search` · `GET /search` · passed 3/3 live tests, ~1096 ms

Search all news and pages on the official website of St. Anne School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"understanding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_stannenj_search.search",
  "inputs": {
    "search": "understanding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stannenj.com.

## Not used

- `/pages`: failed live test: empty list

