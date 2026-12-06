# Educational Service District 112

The official website of Educational Service District 112 (Vancouver, WA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.esd112.org
- **API:** https://www.esd112.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Educational Service District 112

`education.usk12_esd112_news.search` · `GET /posts` · passed 3/3 live tests, ~1737 ms

Latest news, announcements and notices published on the official website of Educational Service District 112 (Vancouver, WA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_esd112_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Educational Service District 112

`education.usk12_esd112_pages.search` · `GET /pages` · passed 3/3 live tests, ~2298 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Educational Service District 112 (Vancouver, WA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_esd112_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Educational Service District 112

`education.usk12_esd112_search.search` · `GET /search` · passed 3/3 live tests, ~2010 ms

Search all news and pages on the official website of Educational Service District 112 (Vancouver, WA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"weathering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_esd112_search.search",
  "inputs": {
    "search": "weathering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.esd112.org.

