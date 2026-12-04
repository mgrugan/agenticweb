# datahub.hhs.gov

Open data published by datahub.hhs.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datahub.hhs.gov
- **API:** https://datahub.hhs.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### ASPR Treatments Locator

`government.datahub_hhs_data_top3.get` · `GET /resource/879u-23sm.json` · passed 3/3 live tests, ~1172 ms

ASPR Treatments Locator Outpatient COVID-19 and influenza (flu) medications may be available at additional locations not listed on this dataset. The locations displayed have either self-attested they have inventory of COVID-19 or influenza antiviral medications within at least the last two months and/or reported participation in the Paxlovid Patient Assistance Program. All the…

Example:

```json
{
  "action": "government.datahub_hhs_data_top3.get",
  "inputs": {}
}
```

### COVID-19 Reported Patient Impact and Hospital Capacity by State (RAW)

`government.datahub_hhs_data_top4.get` · `GET /resource/6xf2-c3ie.json` · passed 3/3 live tests, ~268 ms

After May 3, 2024, this dataset and webpage will no longer be updated because hospitals are no longer required to report data on COVID-19 hospital admissions, and hospital capacity and occupancy data, to HHS through CDC’s National Healthcare Safety Network. Data voluntarily reported to NHSN after May 1, 2024, will be available starting May 10, 2024, at COVID Data Tracker Hospi…

Example:

```json
{
  "action": "government.datahub_hhs_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datahub.hhs.gov

`government.datahub_hhs_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~792 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datahub.hhs.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datahub_hhs_data_datasets.search",
  "inputs": {
    "domains": "datahub.hhs.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://datahub.hhs.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/uqq2-txqb.json`: failed live test: response exceeds 1000000 bytes
- `/resource/sgxm-t72h.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

