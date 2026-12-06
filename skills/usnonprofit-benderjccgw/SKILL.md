# Bender Jewish Community Center of Greater Washington

The official website of Bender Jewish Community Center of Greater Washington: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.benderjccgw.org
- **API:** https://www.benderjccgw.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bender Jewish Community Center of Greater …

`social.usnonprofit_benderjc_news.search` · `GET /posts` · passed 3/3 live tests, ~997 ms

Latest news, announcements and notices published on the official website of Bender Jewish Community Center of Greater Washington, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_benderjc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bender Jewish Community Center of Great…

`social.usnonprofit_benderjc_pages.search` · `GET /pages` · passed 3/3 live tests, ~464 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bender Jewish Community Center of Greater Washington.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_benderjc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.benderjccgw.org.

## Not used

- `/search`: failed live test: empty list

