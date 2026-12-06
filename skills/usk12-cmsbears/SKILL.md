# Cloudcroft

The official website of Cloudcroft (Cloudcroft, NM): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.cmsbears.org
- **API:** https://www.cmsbears.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cloudcroft

`education.usk12_cmsbears_news.search` · `GET /posts` · passed 3/3 live tests, ~5782 ms

Latest news, announcements and notices published on the official website of Cloudcroft (Cloudcroft, NM), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cmsbears_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cloudcroft

`education.usk12_cmsbears_pages.search` · `GET /pages` · passed 3/3 live tests, ~10680 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cloudcroft (Cloudcroft, NM).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cmsbears_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cloudcroft

`education.usk12_cmsbears_search.search` · `GET /search` · passed 3/3 live tests, ~8933 ms

Search all news and pages on the official website of Cloudcroft (Cloudcroft, NM) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"powerschool"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cmsbears_search.search",
  "inputs": {
    "search": "powerschool",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cmsbears.org.

