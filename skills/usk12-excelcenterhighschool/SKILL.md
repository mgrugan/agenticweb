# The Excel Center (For Adults)

The official website of The Excel Center (For Adults) (Austin, TX): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://excelcenterhighschool.org
- **API:** https://excelcenterhighschool.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Excel Center (For Adults)

`education.usk12_excelcenterhig_news.search` · `GET /posts` · passed 3/3 live tests, ~1542 ms

Latest news, announcements and notices published on the official website of The Excel Center (For Adults) (Austin, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_excelcenterhig_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Excel Center (For Adults)

`education.usk12_excelcenterhig_pages.search` · `GET /pages` · passed 3/3 live tests, ~1088 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Excel Center (For Adults) (Austin, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_excelcenterhig_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Excel Center (For Adults)

`education.usk12_excelcenterhig_search.search` · `GET /search` · passed 3/3 live tests, ~1168 ms

Search all news and pages on the official website of The Excel Center (For Adults) (Austin, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tabulations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_excelcenterhig_search.search",
  "inputs": {
    "search": "tabulations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://excelcenterhighschool.org.

