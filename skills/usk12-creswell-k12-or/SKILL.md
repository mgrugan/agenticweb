# Creswell SD 40

The official website of Creswell SD 40 (Creswell, OR): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://creswell.k12.or.us
- **API:** https://creswell.k12.or.us/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Creswell SD 40

`education.usk12_creswell_k12_o_news.search` · `GET /posts` · passed 3/3 live tests, ~4022 ms

Latest news, announcements and notices published on the official website of Creswell SD 40 (Creswell, OR), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_creswell_k12_o_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Creswell SD 40

`education.usk12_creswell_k12_o_pages.search` · `GET /pages` · passed 3/3 live tests, ~7984 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Creswell SD 40 (Creswell, OR).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_creswell_k12_o_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Creswell SD 40

`education.usk12_creswell_k12_o_search.search` · `GET /search` · passed 3/3 live tests, ~2255 ms

Search all news and pages on the official website of Creswell SD 40 (Creswell, OR) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thursday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_creswell_k12_o_search.search",
  "inputs": {
    "search": "thursday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://creswell.k12.or.us.
Publishes llms.txt.

