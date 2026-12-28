# London Air Quality Network

Current air quality index for every monitoring site in London, grouped by borough, plus the pollutant definitions.

- **Category:** science
- **Website:** https://www.londonair.org.uk/LondonAir/API/
- **API:** https://api.erg.ic.ac.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the latest hourly air quality index for all London sites

`science.london_air_quality_air_quality.get` · `GET /AirQuality/Hourly/MonitoringIndex/GroupName=London/Json` · passed 3/3 live tests, ~11059 ms

Example:

```json
{
  "action": "science.london_air_quality_air_quality.get",
  "inputs": {}
}
```

### List pollutants with descriptions and health effects

`science.london_air_quality_air_quality2.get` · `GET /AirQuality/Information/Species/Json` · passed 3/3 live tests, ~811 ms

Example:

```json
{
  "action": "science.london_air_quality_air_quality2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.londonair.org.uk.
Forms found: 3 (0 search).

