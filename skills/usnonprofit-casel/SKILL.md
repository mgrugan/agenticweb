# Collaborative for Academic, Social, and Emotional Learning

The official website of Collaborative for Academic, Social, and Emotional Learning: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://casel.org
- **API:** https://casel.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Collaborative for Academic, Social, and Em…

`social.usnonprofit_casel_news.search` · `GET /posts` · passed 3/3 live tests, ~1709 ms

Latest news, announcements and notices published on the official website of Collaborative for Academic, Social, and Emotional Learning, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_casel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Collaborative for Academic, Social, and…

`social.usnonprofit_casel_pages.search` · `GET /pages` · passed 3/3 live tests, ~1714 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Collaborative for Academic, Social, and Emotional Learning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_casel_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Collaborative for Academic, Soci…

`social.usnonprofit_casel_search.search` · `GET /search` · passed 3/3 live tests, ~2205 ms

Search all news and pages on the official website of Collaborative for Academic, Social, and Emotional Learning and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"selecting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_casel_search.search",
  "inputs": {
    "search": "selecting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://casel.org.

