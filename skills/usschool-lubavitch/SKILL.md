# 770 Eastern Parkway Chabad Lubavitch HQ

The official website of 770 Eastern Parkway Chabad Lubavitch HQ: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.lubavitch.com
- **API:** https://www.lubavitch.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 770 Eastern Parkway Chabad Lubavitch HQ

`education.usschool_lubavitch_news.search` · `GET /posts` · passed 3/3 live tests, ~1070 ms

Latest news, announcements and notices published on the official website of 770 Eastern Parkway Chabad Lubavitch HQ, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_lubavitch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 770 Eastern Parkway Chabad Lubavitch HQ

`education.usschool_lubavitch_pages.search` · `GET /pages` · passed 3/3 live tests, ~1788 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 770 Eastern Parkway Chabad Lubavitch HQ.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_lubavitch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 770 Eastern Parkway Chabad Lubav…

`education.usschool_lubavitch_search.search` · `GET /search` · passed 3/3 live tests, ~1822 ms

Search all news and pages on the official website of 770 Eastern Parkway Chabad Lubavitch HQ and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chanukah"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_lubavitch_search.search",
  "inputs": {
    "search": "chanukah",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lubavitch.com.

