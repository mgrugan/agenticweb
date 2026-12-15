# Maatsii

Live LinReg fan charts, 64-setup playbook, 11-section MTF TA. Remote MCP, no API key.

Hosted MCP server `https://mcp.maatsii.com/mcp`, listed in the official MCP registry as `com.maatsii/linreg`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Maatsii Chart Map** (`developer.linreg_maatsii_chart_map.get`): The authoritative 200-chart / 25-group map (id -> symbol/timeframe/group), including the group ALIASES (NQ, GOLD, PLTR, ...) and the derived tickCharts inventory (which ids are 100T/1000T tick charts). Chart ids are non-contiguous; use this to route a symbol to the right ids. The printed header on a render always wins over the map.
- **Maatsii List Setups** (`developer.linreg_maatsii_list_setups.get`): List all 64 active LinReg setups (45 Fan #-series + 19 Tick T-series). detail:"full" (default) includes each setup's playbook text (logic/entry/confirmation/exit/stop/target/edge); detail:"card" is a lightweight catalog for browsing. Filter by type (FAN|TICK|ALL), direction, category, and/or timeframe (TICK setups — and the tick-native Fan #34 — apply ONLY on 100T/1000T tick charts, never on time-based intervals). Note: catalog direction is the pattern's native side, NOT the trade side, and strengthTier is an ID-band label, not live chart state.
- **Maatsii Reading Guide** (`developer.linreg_maatsii_reading_guide.get`): How to read a Maatsii chart correctly: the price is on the RIGHT AXIS; the black last-price tag = header Close; fan labels are <TF> <type> (R/S/EQ); volume profile and VWAP are never levels to read (header Vol = bar volume; mid = labelled EQ). No OCR, no pixel math, no 'black box' hunting.
- **Maatsii Analysis Framework** (`developer.linreg_maatsii_analysis_framework.get`): The 11-section multi-timeframe (MTF) LinReg analysis structure — the per-group timeframe hierarchy (use the intervals you actually fetched), alignment/divergence scoring, setup verification via playbook text, optional intermarket section, and the Master Trade List + bull/base/bear scenario tree — to produce a full TA with actionable levels.
- **Maatsii Fan Guide** (`developer.linreg_maatsii_fan_guide.get`): LinReg fan geometry: what the fans are (EQ centerline + S1-3/R1-3 rails at ±1/2/3σ), rail parity (R≈S), EQ mean-reversion, the <TF> <R|S|EQ> label convention, confluence zones (3+ multi-timeframe lines converging), and slope alignment — how to read fan structure like the methodology intends.
