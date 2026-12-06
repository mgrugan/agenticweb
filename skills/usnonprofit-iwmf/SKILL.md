# International Women’s Media Foundation

The official website of International Women’s Media Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.iwmf.org
- **API:** https://www.iwmf.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Women’s Media Foundation

`social.usnonprofit_iwmf_news.search` · `GET /posts` · passed 3/3 live tests, ~1182 ms

Latest news, announcements and notices published on the official website of International Women’s Media Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iwmf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Women’s Media Foundation

`social.usnonprofit_iwmf_pages.search` · `GET /pages` · passed 3/3 live tests, ~794 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Women’s Media Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iwmf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Women’s Media Foun…

`social.usnonprofit_iwmf_search.search` · `GET /search` · passed 3/3 live tests, ~915 ms

Search all news and pages on the official website of International Women’s Media Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"trailblazing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iwmf_search.search",
  "inputs": {
    "search": "trailblazing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.iwmf.org.

