# Fremont County School District #21

The official website of Fremont County School District #21 (Ft. Washakie, WY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.fortwashakieschool.com
- **API:** https://www.fortwashakieschool.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fremont County School District #21

`education.usk12_fortwashakiesc_news.search` · `GET /posts` · passed 3/3 live tests, ~4812 ms

Latest news, announcements and notices published on the official website of Fremont County School District #21 (Ft. Washakie, WY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fortwashakiesc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fremont County School District #21

`education.usk12_fortwashakiesc_pages.search` · `GET /pages` · passed 3/3 live tests, ~6616 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fremont County School District #21 (Ft. Washakie, WY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fortwashakiesc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fremont County School District #21

`education.usk12_fortwashakiesc_search.search` · `GET /search` · passed 3/3 live tests, ~9197 ms

Search all news and pages on the official website of Fremont County School District #21 (Ft. Washakie, WY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"check"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_fortwashakiesc_search.search",
  "inputs": {
    "search": "check",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fortwashakieschool.com.

