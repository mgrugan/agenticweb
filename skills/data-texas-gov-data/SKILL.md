# data.texas.gov

Open data published by data.texas.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.texas.gov
- **API:** https://data.texas.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Winners List of Texas Lottery® Prizes

`government.data_texas_data_top1.get` · `GET /resource/54pj-3dxy.json` · passed 3/3 live tests, ~523 ms

List of winner claims for Texas Lottery® prizes with player (excluding identity of those designated anonymous), prize, game and selling retailer information. GOV'T § 466.411: A prize winner, or owner of a legal entity that is a prize winner, of a lottery prize in an amount equal to $1 million or more may choose to remain anonymous. If the prize is an annuity, then the prize wi…

Example:

```json
{
  "action": "government.data_texas_data_top1.get",
  "inputs": {}
}
```

### Mixed Beverage Gross Receipts

`government.data_texas_data_top2.get` · `GET /resource/naix-2893.json` · passed 3/3 live tests, ~253 ms

This file contains a list of taxpayers required to report mixed beverage gross receipts tax reports under Tax Code Chapter 183, Subchapter B. The list provides taxpayer names, amounts reported, and other public information. See https://comptroller.texas.gov/about/policies/privacy.php for more information on our agency’s privacy and security policies

Example:

```json
{
  "action": "government.data_texas_data_top2.get",
  "inputs": {}
}
```

### Insurance agents, adjusters, and people approved to manage insurance-related …

`government.data_texas_data_top3.get` · `GET /resource/kxv3-diwf.json` · passed 3/3 live tests, ~355 ms

The Texas Department of Insurance (TDI) is responsible for licensing, registering, certifying, and regulating people who sell insurance or adjust property and casualty claims in Texas. This data set includes a row for each license held by a person. A person with more than one license will be listed in multiple rows. To view the list of agencies and business licensed by TDI, go…

Example:

```json
{
  "action": "government.data_texas_data_top3.get",
  "inputs": {}
}
```

### Active Sales Tax Permit Holders

`government.data_texas_data_top4.get` · `GET /resource/jrea-zgmq.json` · passed 3/3 live tests, ~217 ms

This file contains a list of taxpayers who hold an active sales tax permit under Tax Code Chapter 151, Subchapter F. The file includes taxpayer and outlet information. See https://comptroller.texas.gov/about/policies/privacy.php for more information on our agency’s privacy and security policies

Example:

```json
{
  "action": "government.data_texas_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.texas.gov

`government.data_texas_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.texas.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_texas_data_datasets.search",
  "inputs": {
    "domains": "data.texas.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.texas.gov

`government.data_texas_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1319 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"54pj-3dxy"` |

Example:

```json
{
  "action": "government.data_texas_data_rows.get",
  "inputs": {
    "dataset_id": "54pj-3dxy"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.texas.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.texas.gov/opensearch.xml

