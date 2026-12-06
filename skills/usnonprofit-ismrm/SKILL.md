# International Society for Magnetic Resonance in Medicine

The official website of International Society for Magnetic Resonance in Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ismrm.org
- **API:** https://www.ismrm.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Society for Magnetic Resonan…

`social.usnonprofit_ismrm_news.search` · `GET /posts` · passed 3/3 live tests, ~2851 ms

Latest news, announcements and notices published on the official website of International Society for Magnetic Resonance in Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ismrm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Society for Magnetic Reso…

`social.usnonprofit_ismrm_pages.search` · `GET /pages` · passed 3/3 live tests, ~2826 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Society for Magnetic Resonance in Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ismrm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Society for Magnet…

`social.usnonprofit_ismrm_search.search` · `GET /search` · passed 3/3 live tests, ~2704 ms

Search all news and pages on the official website of International Society for Magnetic Resonance in Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"december"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ismrm_search.search",
  "inputs": {
    "search": "december",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ismrm.org.

