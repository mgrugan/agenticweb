# Go Voltic site scan

Scans a public website and returns a score with its first findings.

Hosted MCP server `https://go-voltic.com/mcp`, listed in the official MCP registry as `com.go-voltic/site-scan`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **See what Go Voltic sells** (`tools.site_scan_get_offers.get`): List the Go Voltic products on sale now, with the price of each in US dollars, what each one returns, and a buy link prefilled with the site you name. Use it after scan_site when someone wants the full report. The link opens go-voltic.com, where a person confirms they own the site or may have it tested, accepts the terms and pays. This tool never charges anyone.
