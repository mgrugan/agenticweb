# West Cleveland Drop Back In dba Frederick Douglass High Scho

The official website of West Cleveland Drop Back In dba Frederick Douglass High Scho (Cleveland, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.fdhigh.org
- **API:** https://www.fdhigh.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from West Cleveland Drop Back In dba Frederick …

`education.usk12_fdhigh_news.search` · `GET /posts` · passed 3/3 live tests, ~2530 ms

Latest news, announcements and notices published on the official website of West Cleveland Drop Back In dba Frederick Douglass High Scho (Cleveland, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fdhigh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of West Cleveland Drop Back In dba Frederi…

`education.usk12_fdhigh_pages.search` · `GET /pages` · passed 3/3 live tests, ~4334 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of West Cleveland Drop Back In dba Frederick Douglass High Scho (Cleveland, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_fdhigh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of West Cleveland Drop Back In dba …

`education.usk12_fdhigh_search.search` · `GET /search` · passed 3/3 live tests, ~3474 ms

Search all news and pages on the official website of West Cleveland Drop Back In dba Frederick Douglass High Scho (Cleveland, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_fdhigh_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fdhigh.org.

