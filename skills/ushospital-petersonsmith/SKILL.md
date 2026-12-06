# Peterson & Smith Equine Hospital

The official website of Peterson & Smith Equine Hospital: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://www.petersonsmith.com
- **API:** https://www.petersonsmith.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Peterson & Smith Equine Hospital

`health.ushospital_petersons_news.search` · `GET /posts` · passed 3/3 live tests, ~719 ms

Latest news, announcements and notices published on the official website of Peterson & Smith Equine Hospital, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_petersons_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Peterson & Smith Equine Hospital

`health.ushospital_petersons_pages.search` · `GET /pages` · passed 3/3 live tests, ~518 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Peterson & Smith Equine Hospital.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_petersons_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Peterson & Smith Equine Hospital

`health.ushospital_petersons_search.search` · `GET /search` · passed 3/3 live tests, ~912 ms

Search all news and pages on the official website of Peterson & Smith Equine Hospital and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"specializations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_petersons_search.search",
  "inputs": {
    "search": "specializations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.petersonsmith.com.

