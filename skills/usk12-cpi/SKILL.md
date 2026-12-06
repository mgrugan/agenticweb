# Central PA Institute of Science and Technology

The official website of Central PA Institute of Science and Technology (Pleasant Gap, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://cpi.edu
- **API:** https://cpi.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central PA Institute of Science and Techno…

`education.usk12_cpi_news.search` · `GET /posts` · passed 3/3 live tests, ~4546 ms

Latest news, announcements and notices published on the official website of Central PA Institute of Science and Technology (Pleasant Gap, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cpi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central PA Institute of Science and Tec…

`education.usk12_cpi_pages.search` · `GET /pages` · passed 3/3 live tests, ~4333 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central PA Institute of Science and Technology (Pleasant Gap, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cpi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central PA Institute of Science …

`education.usk12_cpi_search.search` · `GET /search` · passed 3/3 live tests, ~3226 ms

Search all news and pages on the official website of Central PA Institute of Science and Technology (Pleasant Gap, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sponsorship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cpi_search.search",
  "inputs": {
    "search": "sponsorship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cpi.edu.

