# Big Creek Elementary

The official website of Big Creek Elementary (Big Creek, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.bigcreekschool.com
- **API:** https://www.bigcreekschool.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Big Creek Elementary

`education.usk12_bigcreekschool_news.search` · `GET /posts` · passed 3/3 live tests, ~1579 ms

Latest news, announcements and notices published on the official website of Big Creek Elementary (Big Creek, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bigcreekschool_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Big Creek Elementary

`education.usk12_bigcreekschool_pages.search` · `GET /pages` · passed 3/3 live tests, ~1558 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Big Creek Elementary (Big Creek, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bigcreekschool_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Big Creek Elementary

`education.usk12_bigcreekschool_search.search` · `GET /search` · passed 3/3 live tests, ~1690 ms

Search all news and pages on the official website of Big Creek Elementary (Big Creek, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pumpkin"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bigcreekschool_search.search",
  "inputs": {
    "search": "pumpkin",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bigcreekschool.com.

