# Focus Humanitarian Assistance USA

The official website of Focus Humanitarian Assistance USA: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.focus-usa.org
- **API:** https://www.focus-usa.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Focus Humanitarian Assistance USA

`social.usnonprofit_focus_us_news.search` · `GET /posts` · passed 3/3 live tests, ~1011 ms

Latest news, announcements and notices published on the official website of Focus Humanitarian Assistance USA, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_focus_us_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Focus Humanitarian Assistance USA

`social.usnonprofit_focus_us_pages.search` · `GET /pages` · passed 3/3 live tests, ~911 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Focus Humanitarian Assistance USA.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_focus_us_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Focus Humanitarian Assistance USA

`social.usnonprofit_focus_us_search.search` · `GET /search` · passed 3/3 live tests, ~1830 ms

Search all news and pages on the official website of Focus Humanitarian Assistance USA and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strengthening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_focus_us_search.search",
  "inputs": {
    "search": "strengthening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.focus-usa.org.

