# US Drought Monitor Data Services (University of Nebraska)

Get the weekly share of the US in each drought category from the official US Drought Monitor.

- **Category:** weather
- **Website:** https://droughtmonitor.unl.edu/DmData/DataDownload/WebServiceInfo.aspx
- **API:** https://usdmdataservices.unl.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Weekly percent of area in each drought category

`weather.us_drought_monitor_drought.get` · `GET /api/USStatistics/GetDroughtSeverityStatisticsByAreaPercent` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `aoi` | yes | string | `"us"` |
| `startdate` | yes | string | `"1/1/2024"` |
| `enddate` | yes | string | `"2/1/2024"` |
| `statisticsType` | yes | integer | `1` |

Example:

```json
{
  "action": "weather.us_drought_monitor_drought.get",
  "inputs": {
    "aoi": "us",
    "startdate": "1/1/2024",
    "enddate": "2/1/2024",
    "statisticsType": 1
  }
}
```

## Site map

Crawled 3 page(s) on https://droughtmonitor.unl.edu.
Forms found: 3 (0 search).

