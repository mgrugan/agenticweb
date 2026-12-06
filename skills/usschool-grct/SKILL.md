# Grand Rapids Civic Theatre & School of Theatre Arts

The official website of Grand Rapids Civic Theatre & School of Theatre Arts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.grct.org
- **API:** https://www.grct.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Grand Rapids Civic Theatre & School of The…

`education.usschool_grct_news.search` · `GET /posts` · passed 3/3 live tests, ~1021 ms

Latest news, announcements and notices published on the official website of Grand Rapids Civic Theatre & School of Theatre Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_grct_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Grand Rapids Civic Theatre & School of …

`education.usschool_grct_pages.search` · `GET /pages` · passed 3/3 live tests, ~1109 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Grand Rapids Civic Theatre & School of Theatre Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_grct_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Grand Rapids Civic Theatre & Sch…

`education.usschool_grct_search.search` · `GET /search` · passed 3/3 live tests, ~1612 ms

Search all news and pages on the official website of Grand Rapids Civic Theatre & School of Theatre Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"promotions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_grct_search.search",
  "inputs": {
    "search": "promotions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.grct.org.

