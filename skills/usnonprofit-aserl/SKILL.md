# Association of Southeastern Research Libraries

The official website of Association of Southeastern Research Libraries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aserl.org
- **API:** https://www.aserl.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of Southeastern Research Libra…

`social.usnonprofit_aserl_news.search` · `GET /posts` · passed 3/3 live tests, ~3498 ms

Latest news, announcements and notices published on the official website of Association of Southeastern Research Libraries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aserl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of Southeastern Research Li…

`social.usnonprofit_aserl_pages.search` · `GET /pages` · passed 3/3 live tests, ~2298 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of Southeastern Research Libraries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aserl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of Southeastern Rese…

`social.usnonprofit_aserl_search.search` · `GET /search` · passed 3/3 live tests, ~2156 ms

Search all news and pages on the official website of Association of Southeastern Research Libraries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"questions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aserl_search.search",
  "inputs": {
    "search": "questions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aserl.org.
Publishes llms.txt.

