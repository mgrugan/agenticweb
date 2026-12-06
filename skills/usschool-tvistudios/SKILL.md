# TVI Actors Studio

The official website of TVI Actors Studio: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.tvistudios.com
- **API:** https://www.tvistudios.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from TVI Actors Studio

`education.usschool_tvistudios_news.search` · `GET /posts` · passed 3/3 live tests, ~1528 ms

Latest news, announcements and notices published on the official website of TVI Actors Studio, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tvistudios_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of TVI Actors Studio

`education.usschool_tvistudios_pages.search` · `GET /pages` · passed 3/3 live tests, ~383 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of TVI Actors Studio.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tvistudios_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of TVI Actors Studio

`education.usschool_tvistudios_search.search` · `GET /search` · passed 3/3 live tests, ~414 ms

Search all news and pages on the official website of TVI Actors Studio and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sitting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_tvistudios_search.search",
  "inputs": {
    "search": "sitting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.tvistudios.com.

