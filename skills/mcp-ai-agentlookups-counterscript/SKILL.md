# CounterScript - Drug Price Benchmarks

Free US drug-price benchmarks from federal data (CMS NADAC): a benchmark, not a price anyone owes.

Hosted MCP server `https://rx.agentlookups.ai/mcp`, listed in the official MCP registry as `ai.agentlookups/counterscript`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up a US drug's fair cash price** (`shopping.counterscript_drug_price.get`): Looks up what US pharmacies actually pay to acquire a drug (the CMS NADAC benchmark, per unit, with its date; for a pen, syringe, autoinjector or cartridge priced per mL whose description states what one holds, nadac.per_container gives the price of one, with container, ml and usd, as candidates and biosimilars do; box sizes are not in the data, so no fill estimate follows), a fair cash-price estimate range, FDA generic equivalents, and Medicare negotiated prices where they apply (medicare_negotiated_prices: one entry per year, including a year CMS has announced, with effective_date, price_30d
