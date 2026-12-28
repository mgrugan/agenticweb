# data.novascotia.ca

Open data published by data.novascotia.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.novascotia.ca
- **API:** https://data.novascotia.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Municipal Property Tax Rates

`government.data_novascotia_ca_d_top2.get` · `GET /resource/ure8-3w7m.json` · passed 3/3 live tests, ~654 ms

Municipal property taxes are set by the council of each municipality and help fund a variety of municipal services and programs provided by the municipality. There are two different types of tax rates: residential and commercial. All tax rates are applied per $100 of taxable property assessment value. Municipal tax revenue is calculated by multiplying the property assessment v…

Example:

```json
{
  "action": "government.data_novascotia_ca_d_top2.get",
  "inputs": {}
}
```

### Awarded Public Tenders

`government.data_novascotia_ca_d_top3.get` · `GET /resource/m6ps-8j6u.json` · passed 3/3 live tests, ~1621 ms

Contains the awarded vendor & amount for government & public sector tenders by entity, vendor, category, start date, end date and awarded date.

Example:

```json
{
  "action": "government.data_novascotia_ca_d_top3.get",
  "inputs": {}
}
```

### Crime Statistics - Crime Severity Index

`government.data_novascotia_ca_d_top4.get` · `GET /resource/w64p-5ue3.json` · passed 3/3 live tests, ~1942 ms

The dataset includes crime statistics from law enforcement agencies operating in Nova Scotia. It is based on police-reported incidents of crime reported through the national Uniform Crime Reporting Survey (UCR). Statistics include the Crime Severity Index (CSI), the Violent Crime Severity Index (VCSI), and the Non-violent Crime Severity Index (NVCSI). Data source: Statistics C…

Example:

```json
{
  "action": "government.data_novascotia_ca_d_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.novascotia.ca

`government.data_novascotia_ca_d_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.novascotia.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_novascotia_ca_d_datasets.search",
  "inputs": {
    "domains": "data.novascotia.ca",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.novascotia.ca.
Forms found: 2 (2 search).
OpenSearch: https://data.novascotia.ca/opensearch.xml

## Not used

- `/resource/3nka-59nz.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

