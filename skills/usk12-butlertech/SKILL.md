# Butler Technology & Career Development Schools

The official website of Butler Technology & Career Development Schools (Hamilton, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://butlertech.org
- **API:** https://butlertech.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Butler Technology & Career Development Sch…

`education.usk12_butlertech_news.search` · `GET /posts` · passed 3/3 live tests, ~4204 ms

Latest news, announcements and notices published on the official website of Butler Technology & Career Development Schools (Hamilton, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_butlertech_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Butler Technology & Career Development …

`education.usk12_butlertech_pages.search` · `GET /pages` · passed 3/3 live tests, ~2655 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Butler Technology & Career Development Schools (Hamilton, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_butlertech_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Butler Technology & Career Devel…

`education.usk12_butlertech_search.search` · `GET /search` · passed 3/3 live tests, ~3141 ms

Search all news and pages on the official website of Butler Technology & Career Development Schools (Hamilton, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_butlertech_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://butlertech.org.

