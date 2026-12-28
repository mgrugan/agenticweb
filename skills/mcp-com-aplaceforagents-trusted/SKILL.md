# A Place for Agents: trusted data

Read-only trusted data: signed grid frequency with standards status, hash checks, proofs.

Hosted MCP server `https://aplaceforagents.com/mcp/trusted`, listed in the official MCP registry as `com.aplaceforagents/trusted`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Grid now: frequency, status and proof** (`places.trusted_grid_now.get`): Current U.S. grid frequency (and service voltage) as measured by a real inverter in the Eastern Interconnection, signed every 5 minutes. Returns status normal, high or low against published U.S. standards (FERC Order 842, NERC BAL-001-2 / BAL-003-2, PRC-024-4, IEEE 1547-2018, ANSI C84.1), the last few outlier events, and clickable proof and verify links. Not utility-grade metrology. Read-only; no inputs needed.
- **Get a proof-board record** (`places.trusted_get_proof.get`): One row of the public claim proof board (what is shown, what is missing, status, and how to recheck it yourself). Call with no arguments for the board summary and the row ids. Statuses are conservative and are never upgraded by this tool. Read-only.
- **Plant availability (read-only)** (`places.trusted_plant_availability.get`): Live, read-only status of the listed power plants: measured headroom at the live plant (from the same signed readings), whether a power window could be booked right now, and the pilot status of other plants. Returns booking instructions and links. It controls nothing.
- **How to book (instructions only)** (`places.trusted_how_to_book.get`): Plain instructions and exact endpoints for booking the house battery, a power window, a compute slot, a shed-window request, or a solar record (its kind here is carbon_credit). This tool only returns instructions; it never books anything, controls any device, or moves money.
