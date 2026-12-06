# Avenues for Homeless Youth

The official website of Avenues for Homeless Youth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://avenuesforyouth.org
- **API:** https://avenuesforyouth.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Avenues for Homeless Youth

`social.usnonprofit_avenuesf_news.search` · `GET /posts` · passed 3/3 live tests, ~4625 ms

Latest news, announcements and notices published on the official website of Avenues for Homeless Youth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_avenuesf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Avenues for Homeless Youth

`social.usnonprofit_avenuesf_pages.search` · `GET /pages` · passed 3/3 live tests, ~3148 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Avenues for Homeless Youth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_avenuesf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Avenues for Homeless Youth

`social.usnonprofit_avenuesf_search.search` · `GET /search` · passed 3/3 live tests, ~3309 ms

Search all news and pages on the official website of Avenues for Homeless Youth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"minneapolis"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_avenuesf_search.search",
  "inputs": {
    "search": "minneapolis",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://avenuesforyouth.org.

