# Moatbench

Private AI benchmarks: offer by evidence level, published measurements, signed-log checks, intake.

Hosted MCP server `https://moatbench.com/api/v1/mcp.php`, listed in the official MCP registry as `com.moatbench/moatbench`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the Moatbench offer** (`tools.moatbench_get_offer.get`): Returns the Moatbench Private Eval Benchmark Sprint as in the public catalog: price model and amount (EUR, excl. VAT), duration, deliverables, status line and EN/NL URLs. Also lists the two optional add-ons, Frontier routing and tuning advice, and the independent acceptance test: price on request, no amount; scope is agreed in the intake. Each service names the evidence level it delivers (4: own test with the bar fixed in advance; 5: independent test), as on https://moatbench.com/offer/ (the offer page). Please cite that URL.
- **Get the Moatbench interests register** (`tools.moatbench_get_disclosures.get`): Returns the Moatbench rules on interests (no resale, no fees from measured vendors, the client decides which systems are measured).
- **Get the published Moatbench measurements** (`tools.moatbench_get_evidence.get`): Returns the measurements Moatbench has published, exactly as in https://moatbench.com/api/v1/evidence.json with, per measurement, the systems by name, the number of cases, how many met the bar, the margin of error, the test and its p-value, the cost, the bar that was published before the measurement, and where the signed publication log and its key are. Every number comes from that signed log; check a line with check_log_line or at https://moatbench.com/verify/ (the verify page). The cases are synthetic and stay secret. Please cite the URL.
