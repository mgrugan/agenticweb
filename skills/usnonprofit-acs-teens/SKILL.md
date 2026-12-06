# Adolescent Counseling Services

The official website of Adolescent Counseling Services: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.acs-teens.org
- **API:** https://www.acs-teens.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Adolescent Counseling Services

`social.usnonprofit_acs_teen_news.search` · `GET /posts` · passed 3/3 live tests, ~2794 ms

Latest news, announcements and notices published on the official website of Adolescent Counseling Services, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acs_teen_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Adolescent Counseling Services

`social.usnonprofit_acs_teen_pages.search` · `GET /pages` · passed 3/3 live tests, ~5937 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Adolescent Counseling Services.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acs_teen_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Adolescent Counseling Services

`social.usnonprofit_acs_teen_search.search` · `GET /search` · passed 3/3 live tests, ~4750 ms

Search all news and pages on the official website of Adolescent Counseling Services and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supporting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_acs_teen_search.search",
  "inputs": {
    "search": "supporting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.acs-teens.org.

