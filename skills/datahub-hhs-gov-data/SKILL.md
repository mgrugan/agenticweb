# datahub.hhs.gov

Open data published by datahub.hhs.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datahub.hhs.gov
- **API:** https://datahub.hhs.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### ASPR Treatments Locator

`government.datahub_hhs_data_top3.get` · `GET /resource/879u-23sm.json` · passed 3/3 live tests, ~480 ms

ASPR Treatments Locator Outpatient COVID-19 and influenza (flu) medications may be available at additional locations not listed on this dataset. The locations displayed have either self-attested they have inventory of COVID-19 or influenza antiviral medications within at least the last two months and/or reported participation in the Paxlovid Patient Assistance Program. All the…

Example:

```json
{
  "action": "government.datahub_hhs_data_top3.get",
  "inputs": {}
}
```

### HHS Unaccompanied Alien Children Program

`government.datahub_hhs_data_top4.get` · `GET /resource/ehpz-xc9n.json` · passed 3/3 live tests, ~319 ms

This data represents unaccompanied alien children who are taken into custody by Customs and Border Protection brought to a facility and processed for transfer to the Department of Health and Human Services (HHS) as required by law. HHS holds the child for testing and quarantine, and shelters the child until the child is placed with a sponsor here in the United States.

Example:

```json
{
  "action": "government.datahub_hhs_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datahub.hhs.gov

`government.datahub_hhs_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~134 ms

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

