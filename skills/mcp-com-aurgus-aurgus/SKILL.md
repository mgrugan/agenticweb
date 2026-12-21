# Aurgus

Governed rebate, billback and lease closes (ASC 606, 705-20, 340-40, 842), every figure traced.

Hosted MCP server `https://mcp.aurgus.com/api/mcp`, listed in the official MCP registry as `com.aurgus/aurgus`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Help / manual** (`tools.aurgus_help.get`): Explains what Aurgus does and how to use it: it computes figures and treatments under ASC 606, 705-20, 340-40 and 842 (lessee) — call a calculator or the treatment explainer directly for a one-off answer with no account, or connect an account to run a rebate/chargeback/billback close on your own files.
- **Explain a rebate / ASC treatment** (`tools.aurgus_explain.get`): States the treatment and the citation for a payment in a trade or incentive program — a customer rebate, a special-pricing or billback credit, a chargeback, a vendor rebate, or a sales commission. US GAAP (ASC 606 / 705-20 / 340-40) by default, or under IFRS (IFRS 15 for consideration payable to a customer and for a sales commission, IAS 2 for supplier rebates), or both side by side — pass framework: us_gaap | ifrs | both. Supply `payment` (which arrangement); `side` (whether they PAY it or RECEIVE it) is optional — inferred for a customer/vendor rebate or a commission, needed only for a charg
- **Calculate an ASC figure** (`tools.aurgus_calculate.get`): Computes a one-off accounting figure from the numbers provided, with the step-by-step math and the paragraph each step relies on. Use it when someone wants the figure for a specific case and gives the inputs: allocate a contract's transaction price across performance obligations by standalone selling price (ASC 606); measure a lessee's lease liability, right-of-use asset and period-by-period schedule (ASC 842); capitalize and amortize a sales commission or other cost to obtain a contract, with the one-year expedient (ASC 340-40); or split a payment to a customer — co-op, market-development fun
