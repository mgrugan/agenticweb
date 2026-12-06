# American Academy of Addiction Psychiatry

The official website of American Academy of Addiction Psychiatry: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aaap.org
- **API:** https://www.aaap.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Academy of Addiction Psychiatry

`social.usnonprofit_aaap_news.search` · `GET /posts` · passed 3/3 live tests, ~3433 ms

Latest news, announcements and notices published on the official website of American Academy of Addiction Psychiatry, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaap_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Academy of Addiction Psychiatry

`social.usnonprofit_aaap_pages.search` · `GET /pages` · passed 3/3 live tests, ~4443 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Academy of Addiction Psychiatry.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaap_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Academy of Addiction Ps…

`social.usnonprofit_aaap_search.search` · `GET /search` · passed 3/3 live tests, ~3087 ms

Search all news and pages on the official website of American Academy of Addiction Psychiatry and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"discussion"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aaap_search.search",
  "inputs": {
    "search": "discussion",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aaap.org.

