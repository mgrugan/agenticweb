# Beginning With Children Charter School Ii

The official website of Beginning With Children Charter School Ii (Brooklyn, NY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://bwccs2.org
- **API:** https://bwccs2.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Beginning With Children Charter School Ii

`education.usk12_bwccs2_news.search` · `GET /posts` · passed 3/3 live tests, ~5687 ms

Latest news, announcements and notices published on the official website of Beginning With Children Charter School Ii (Brooklyn, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bwccs2_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Beginning With Children Charter School Ii

`education.usk12_bwccs2_pages.search` · `GET /pages` · passed 3/3 live tests, ~2606 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Beginning With Children Charter School Ii (Brooklyn, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bwccs2_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Beginning With Children Charter …

`education.usk12_bwccs2_search.search` · `GET /search` · passed 3/3 live tests, ~1749 ms

Search all news and pages on the official website of Beginning With Children Charter School Ii (Brooklyn, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"performances"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bwccs2_search.search",
  "inputs": {
    "search": "performances",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bwccs2.org.

