# GDACS Global Disaster Alerts

Earthquakes, cyclones, floods, droughts and volcano alerts worldwide from the UN/EU Global Disaster Alert and Coordination System, with alert level and affected country.

- **Category:** science
- **Website:** https://www.gdacs.org/gdacsapi/swagger/index.html
- **API:** https://www.gdacs.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search disaster events by type and date range

`science.gdacs_disaster_alert_disasters.get` · `GET /gdacsapi/api/events/geteventlist/SEARCH` · passed 3/3 live tests, ~2285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `eventlist` | yes | string | `"EQ"` |
| `fromDate` | yes | string | `"2026-09-01"` |
| `toDate` | yes | string | `"2026-12-01"` |

Example:

```json
{
  "action": "science.gdacs_disaster_alert_disasters.get",
  "inputs": {
    "eventlist": "EQ",
    "fromDate": "2026-09-01",
    "toDate": "2026-12-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.gdacs.org.

