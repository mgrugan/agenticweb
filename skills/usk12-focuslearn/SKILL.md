# Focus Learning Academy of Southwestern Columbus

The official website of Focus Learning Academy of Southwestern Columbus (Columbus, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.focuslearn.org
- **API:** https://www.focuslearn.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Focus Learning Academy of Southwestern Col…

`education.usk12_focuslearn_news.search` · `GET /posts` · passed 3/3 live tests, ~4650 ms

Latest news, announcements and notices published on the official website of Focus Learning Academy of Southwestern Columbus (Columbus, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_focuslearn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Focus Learning Academy of Southwestern …

`education.usk12_focuslearn_pages.search` · `GET /pages` · passed 3/3 live tests, ~3425 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Focus Learning Academy of Southwestern Columbus (Columbus, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_focuslearn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Focus Learning Academy of Southw…

`education.usk12_focuslearn_search.search` · `GET /search` · passed 3/3 live tests, ~5614 ms

Search all news and pages on the official website of Focus Learning Academy of Southwestern Columbus (Columbus, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_focuslearn_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.focuslearn.org.

