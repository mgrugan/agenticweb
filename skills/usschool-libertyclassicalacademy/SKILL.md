# Liberty Classical Academy

The official website of Liberty Classical Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.libertyclassicalacademy.org
- **API:** https://www.libertyclassicalacademy.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Liberty Classical Academy

`education.usschool_libertyclas_news.search` · `GET /posts` · passed 3/3 live tests, ~2925 ms

Latest news, announcements and notices published on the official website of Liberty Classical Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_libertyclas_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Liberty Classical Academy

`education.usschool_libertyclas_pages.search` · `GET /pages` · passed 3/3 live tests, ~3686 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Liberty Classical Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_libertyclas_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Liberty Classical Academy

`education.usschool_libertyclas_search.search` · `GET /search` · passed 3/3 live tests, ~1950 ms

Search all news and pages on the official website of Liberty Classical Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spanish"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_libertyclas_search.search",
  "inputs": {
    "search": "spanish",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.libertyclassicalacademy.org.

