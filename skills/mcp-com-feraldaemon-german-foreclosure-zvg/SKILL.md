# Strichliste: German Foreclosure Auctions (ZVG)

Daily counts of German foreclosure auctions (Zwangsversteigerung) by state and court; bid limits.

Hosted MCP server `https://strichliste.feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon/german-foreclosure-zvg`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Foreclosure auction counts** (`tools.german_foreclosure_z_foreclosure_counts.get`): How many foreclosure auction dates (Zwangsversteigerungstermine) German courts list on zvg-portal.de at the last nightly count. Without `state`: Germany, with one row per federal state, per object type and per week. With `state`: that state, with one row per court (Amtsgericht) and per object type. Each row has the upcoming dates, the dates within 30 days, the cancelled dates and the median appraised value (Verkehrswert). Counts only: no address, no case number.
- **Movement since the previous count** (`tools.german_foreclosure_z_foreclosure_movement.get`): What changed on zvg-portal.de since the previous nightly count: dates newly published, dates newly cancelled, and entries that are gone. Without `state`: Germany, each federal state, each night on record, and the courts with the most new dates. With `state`: that state and its courts. For a scheduled agent that watches one region for new auction dates.
- **Where to get the single lots** (`tools.german_foreclosure_z_lot_data_sources.get`): Where to get each auction date as a record with address, case number, appraised value and the court appraisal (Gutachten). This server holds counts only. The answer names two sources: the official portal (free, HTML pages and PDF files) and a paid Apify actor by the publisher of this server (JSON records, with the passages of the appraisal that mention a right of residence, a usufruct, tenants or defects). It gives the actor input for the `state`, `city_or_zip` and value range that you name.
