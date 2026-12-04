# Carbon Intensity (UK)

How clean Great Britain's electricity is now and over the next day, by postcode, from the National Energy System Operator.

- **Category:** data
- **Website:** https://carbonintensity.org.uk
- **API:** https://api.carbonintensity.org.uk
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Carbon intensity of GB electricity right now

`data.carbon_intensity_intensity.get` · `GET /intensity` · passed 3/3 live tests, ~587 ms

Example:

```json
{
  "action": "data.carbon_intensity_intensity.get",
  "inputs": {}
}
```

### Grid carbon intensity forecast for a postcode, half-hour by half-hour, for tw…

`data.carbon_intensity_forecast.get` · `GET /regional/intensity/{from}/fw48h/postcode/{postcode}` · passed 3/3 live tests, ~2742 ms

Grid carbon intensity forecast for a postcode, half-hour by half-hour, for two days

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"2026-12-04"` |
| `postcode` | yes | string | `"RG10"` |

Example:

```json
{
  "action": "data.carbon_intensity_forecast.get",
  "inputs": {
    "from": "2026-12-04",
    "postcode": "RG10"
  }
}
```

## Site map

Crawled 2 page(s) on https://carbonintensity.org.uk.

