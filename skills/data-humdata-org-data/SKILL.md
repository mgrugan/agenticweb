# The Humanitarian Data Exchange (HDX)

Open data published by The Humanitarian Data Exchange (HDX): search its datasets, see their details and download links.

- **Category:** government
- **Website:** https://data.humdata.org
- **API:** https://data.humdata.org/api/3/action
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a dataset's details and download links on The Humanitarian Data Exchange …

`government.data_humdata_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~192 ms

Get a dataset's details and download links on The Humanitarian Data Exchange (HDX)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"tropical-cyclone-maria-damage-assessment-in-the-southern-part-of-dominica"` |

Example:

```json
{
  "action": "government.data_humdata_data_dataset.get",
  "inputs": {
    "id": "tropical-cyclone-maria-damage-assessment-in-the-southern-part-of-dominica"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.humdata.org.

## Not used

- `/package_search`: failed live test: response exceeds 1000000 bytes

