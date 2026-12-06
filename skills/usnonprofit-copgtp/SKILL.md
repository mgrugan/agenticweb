# Council of Professional Geropsychology Training Programs

The official website of Council of Professional Geropsychology Training Programs: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.copgtp.org
- **API:** https://www.copgtp.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Council of Professional Geropsychology Tra…

`social.usnonprofit_copgtp_news.search` · `GET /posts` · passed 3/3 live tests, ~1688 ms

Latest news, announcements and notices published on the official website of Council of Professional Geropsychology Training Programs, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_copgtp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Council of Professional Geropsychology …

`social.usnonprofit_copgtp_pages.search` · `GET /pages` · passed 3/3 live tests, ~1455 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Council of Professional Geropsychology Training Programs.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_copgtp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Council of Professional Geropsyc…

`social.usnonprofit_copgtp_search.search` · `GET /search` · passed 3/3 live tests, ~932 ms

Search all news and pages on the official website of Council of Professional Geropsychology Training Programs and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"checkman"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_copgtp_search.search",
  "inputs": {
    "search": "checkman",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.copgtp.org.

