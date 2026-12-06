# Association of International Education Administrators

The official website of Association of International Education Administrators: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aieaworld.org
- **API:** https://aieaworld.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of International Education Adm…

`social.usnonprofit_aieaworl_news.search` · `GET /posts` · passed 3/3 live tests, ~273 ms

Latest news, announcements and notices published on the official website of Association of International Education Administrators, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aieaworl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of International Education …

`social.usnonprofit_aieaworl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1990 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of International Education Administrators.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aieaworl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of International Edu…

`social.usnonprofit_aieaworl_search.search` · `GET /search` · passed 3/3 live tests, ~1121 ms

Search all news and pages on the official website of Association of International Education Administrators and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"resettlement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aieaworl_search.search",
  "inputs": {
    "search": "resettlement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aieaworld.org.

