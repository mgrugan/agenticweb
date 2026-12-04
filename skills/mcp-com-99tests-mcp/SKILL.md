# 99tests

Order human-run real-device app tests from your coding agent; verified bugs return as fix prompts.

Hosted MCP server `https://99tests.com/api/mcp`, listed in the official MCP registry as `com.99tests/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List packages** (`tools.mcp_list_packages.get`): List 99tests packages, prices (INR + GST and USD), session counts, devices and turnaround.
- **Get sample report** (`tools.mcp_get_sample_report.get`): Get a description and link to an example 99tests report, so you can see the format before paying.
