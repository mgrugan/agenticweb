# Freight Benchmarks

US import container fee benchmarks by port, with demurrage, duty and landed cost calculators.

Hosted MCP server `https://freightbenchmarks.com/mcp`, listed in the official MCP registry as `com.freightbenchmarks/benchmarks`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List ports with fee benchmarks** (`tools.benchmarks_list_ports.get`): The US seaports and inland rail hubs Freight Benchmarks publishes import container fee benchmarks for, each with its shipment count, the share of shipments billed a delay fee and the average extra charges per shipment, plus the all-ports figures. Use it to find a port's key for get_port_fees or to compare ports.
- **List the fees tracked** (`tools.benchmarks_list_fees.get`): The fees Freight Benchmarks tracks on US import container shipments, each with a one-sentence definition and its all-ports figures: how often it was billed and what it cost. Use it to find a fee's key for get_fee.
- **Demurrage and detention rate over time** (`tools.benchmarks_get_dd_rate.get`): The Freight Benchmarks D&D Rate: the share of US import ocean container shipments billed demurrage or per diem (detention) at least once, for the latest final quarter, the same quarter a year earlier, the trailing 12 months, and every quarter and year in the data.
- **US customs user fees and bond guidelines** (`tools.benchmarks_get_customs_user_fees.get`): The statutory US customs user fees in force: the Merchandise Processing Fee rate with its minimum and maximum per entry, the Harbor Maintenance Fee rate, and the guidelines US Customs and Border Protection publishes for sizing a customs bond, each with its legal citation, source and effective date. Statutory figures, not measurements.
- **Landed cost calculator** (`tools.benchmarks_calculate_landed_cost.get`): Adds up the landed cost of a US import container shipment line by line: the goods, ocean freight, delivery trucking, brokerage, duty, the Merchandise Processing Fee and the Harbor Maintenance Fee from the figures you give, plus the extra charges importers at the chosen port were billed after arrival, from Freight Benchmarks' invoice data. Each line says whether it came from your figures, from law or from the data.
