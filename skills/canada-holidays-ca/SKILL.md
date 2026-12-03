# Canada Holidays

This API lists all 31 public holidays for all 13 provinces and territories in Canada, including federal holidays.

- **Category:** data
- **Website:** https://canada-holidays.ca/api
- **API:** https://canada-holidays.ca
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Root

`data.canada_holidays_ca_info.get` · `GET /api/v1` · passed 3/3 live tests, ~123 ms

Returns a welcome message.

Example:

```json
{
  "action": "data.canada_holidays_ca_info.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://canada-holidays.ca.
Forms found: 1 (0 search).
Publishes llms.txt.

## Not used

- `/api/v1/holidays`: disallowed by robots.txt
- `/api/v1/holidays/{holidayId}`: disallowed by robots.txt
- `/api/v1/provinces`: disallowed by robots.txt
- `/api/v1/provinces/{provinceId}`: disallowed by robots.txt
- `/api/v1/spec`: disallowed by robots.txt

