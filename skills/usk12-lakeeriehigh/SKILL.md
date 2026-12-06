# Lake Erie International High School

The official website of Lake Erie International High School (Cleveland, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://lakeeriehigh.org
- **API:** https://lakeeriehigh.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake Erie International High School

`education.usk12_lakeeriehigh_news.search` · `GET /posts` · passed 3/3 live tests, ~219 ms

Latest news, announcements and notices published on the official website of Lake Erie International High School (Cleveland, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_lakeeriehigh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake Erie International High School

`education.usk12_lakeeriehigh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1794 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake Erie International High School (Cleveland, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_lakeeriehigh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake Erie International High School

`education.usk12_lakeeriehigh_search.search` · `GET /search` · passed 3/3 live tests, ~346 ms

Search all news and pages on the official website of Lake Erie International High School (Cleveland, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_lakeeriehigh_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lakeeriehigh.org.

