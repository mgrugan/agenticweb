# Today in History (muffinlabs)

Get the events, births and deaths for any day of the year in one call, each with a year and links.

- **Category:** education
- **Website:** https://history.muffinlabs.com/
- **API:** https://history.muffinlabs.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get events, births and deaths for a day of the year

`education.today_in_history_muf_history.get` · `GET /date/{month}/{day}` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `month` | yes | integer | `7` |
| `day` | yes | integer | `20` |

Example:

```json
{
  "action": "education.today_in_history_muf_history.get",
  "inputs": {
    "month": 7,
    "day": 20
  }
}
```

## Site map

Crawled 3 page(s) on https://history.muffinlabs.com.

