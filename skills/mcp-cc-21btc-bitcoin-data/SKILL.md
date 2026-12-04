# 21btc.cc Bitcoin Data

Live Bitcoin price, ETF flows, treasuries, on-chain metrics, fees, derivatives & wiki search.

Hosted MCP server `https://21btc.cc/mcp`, listed in the official MCP registry as `cc.21btc/bitcoin-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bitcoin price** (`shopping.bitcoin_data_get_price.get`): Live BTC price in USD and 7 other currencies (official FX reference rates). Same data as GET /api/v1/price. Read-only.
- **Spot Bitcoin ETF flows** (`shopping.bitcoin_data_get_etf_flows.get`): US spot Bitcoin ETFs: issuer, BTC held, AUM (USD, computed), fee, latest/5d/20d/cumulative flows (USD millions), the current flow streak and the latest verified issuer news. Same data as GET /api/v1/etf. Read-only.
- **Risk On/Off score** (`shopping.bitcoin_data_get_risk_score.get`): Risk On/Off composite score (0–100) with every input, formula and source. Same data as GET /api/v1/risk. Read-only.
- **Bitcoin volatility** (`shopping.bitcoin_data_get_volatility.get`): Annualised realised volatility over 7/30/90/365 days and by year. Same data as GET /api/v1/volatility. Read-only.
- **Bitcoin holders: companies, funds, governments** (`shopping.bitcoin_data_get_holders.get`): Bitcoin holders: companies, funds, governments (BTC, 7-day change). Same data as GET /api/v1/holders. Read-only.
- **Rainbow model (a model, not a forecast)** (`shopping.bitcoin_data_get_rainbow_model.get`): Rainbow model fit parameters and today's deviation (a model, not a forecast). Same data as GET /api/v1/rainbow. Read-only.
