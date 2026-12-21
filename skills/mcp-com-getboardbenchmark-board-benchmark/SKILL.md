# Board Benchmark

Board Benchmark compares your building -- Board Benchmark MCP server: pricing, samples, and checks.

Hosted MCP server `https://getboardbenchmark.com/api/mcp`, listed in the official MCP registry as `com.getboardbenchmark/board-benchmark`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.board_benchmark_get_pricing.get`): Get pricing summary and pricing page URL for Board Benchmark
- **Get sample** (`tools.board_benchmark_get_sample.get`): Get free sample/checker link for Board Benchmark
- **Run check** (`tools.board_benchmark_run_check.get`): Search published Board Benchmark pages by keyword, or get the free checker link.
- **Get checkout** (`tools.board_benchmark_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.board_benchmark_get_analytics.get`): Public catalog analytics: Published Board Benchmark pages catalog (18 live files).
