# Aladhan Islamic Calendar

Convert dates between the Gregorian and Islamic (Hijri) calendars and see a whole month side by side, useful for planning lessons and bookings around Ramadan and Eid.

- **Category:** data
- **Website:** https://aladhan.com/islamic-calendar-api
- **API:** https://api.aladhan.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Convert a Gregorian date to the Islamic calendar

`data.aladhan_islamic_cale_calendar.get` · `GET /v1/gToH/{date}` · passed 3/3 live tests, ~26 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"04-12-2026"` |

Example:

```json
{
  "action": "data.aladhan_islamic_cale_calendar.get",
  "inputs": {
    "date": "04-12-2026"
  }
}
```

### Get the Islamic dates and holidays for every day of a Gregorian month

`data.aladhan_islamic_cale_calendar2.get` · `GET /v1/gToHCalendar/{month}/{year}` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `month` | yes | integer | `3` |
| `year` | yes | integer | `2027` |

Example:

```json
{
  "action": "data.aladhan_islamic_cale_calendar2.get",
  "inputs": {
    "month": 3,
    "year": 2027
  }
}
```

## Site map

Crawled 3 page(s) on https://aladhan.com.

