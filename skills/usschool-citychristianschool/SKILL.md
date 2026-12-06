# City Christian Schools

The official website of City Christian Schools: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://citychristianschool.com
- **API:** https://citychristianschool.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City Christian Schools

`education.usschool_citychristi_news.search` · `GET /posts` · passed 3/3 live tests, ~1007 ms

Latest news, announcements and notices published on the official website of City Christian Schools, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_citychristi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City Christian Schools

`education.usschool_citychristi_search.search` · `GET /search` · passed 3/3 live tests, ~1070 ms

Search all news and pages on the official website of City Christian Schools and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"experience"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_citychristi_search.search",
  "inputs": {
    "search": "experience",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://citychristianschool.com.

## Not used

- `/pages`: failed live test: empty list

