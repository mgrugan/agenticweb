# Anne Frank Center for Mutual Respect

The official website of Anne Frank Center for Mutual Respect: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.annefrank.com
- **API:** https://www.annefrank.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Anne Frank Center for Mutual Respect

`social.usnonprofit_annefran_news.search` · `GET /posts` · passed 3/3 live tests, ~2264 ms

Latest news, announcements and notices published on the official website of Anne Frank Center for Mutual Respect, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annefran_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Anne Frank Center for Mutual Respect

`social.usnonprofit_annefran_pages.search` · `GET /pages` · passed 3/3 live tests, ~2567 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Anne Frank Center for Mutual Respect.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annefran_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Anne Frank Center for Mutual Res…

`social.usnonprofit_annefran_search.search` · `GET /search` · passed 3/3 live tests, ~3145 ms

Search all news and pages on the official website of Anne Frank Center for Mutual Respect and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"challenged"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_annefran_search.search",
  "inputs": {
    "search": "challenged",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.annefrank.com.

