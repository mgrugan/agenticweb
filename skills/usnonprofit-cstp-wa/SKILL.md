# Center for Strengthening the Teaching Profession

The official website of Center for Strengthening the Teaching Profession: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cstp-wa.org
- **API:** https://cstp-wa.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Strengthening the Teaching Prof…

`social.usnonprofit_cstp_wa_news.search` · `GET /posts` · passed 3/3 live tests, ~655 ms

Latest news, announcements and notices published on the official website of Center for Strengthening the Teaching Profession, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cstp_wa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for Strengthening the Teaching P…

`social.usnonprofit_cstp_wa_pages.search` · `GET /pages` · passed 3/3 live tests, ~765 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for Strengthening the Teaching Profession.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cstp_wa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Strengthening the Tea…

`social.usnonprofit_cstp_wa_search.search` · `GET /search` · passed 3/3 live tests, ~547 ms

Search all news and pages on the official website of Center for Strengthening the Teaching Profession and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"practices"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cstp_wa_search.search",
  "inputs": {
    "search": "practices",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cstp-wa.org.

