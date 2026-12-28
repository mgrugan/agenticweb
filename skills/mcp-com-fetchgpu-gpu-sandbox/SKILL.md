# FetchGPU · GPU MCP setup for Claude Code and Codex (US businesses)

Read-only. Paid MCP runs PyTorch on a 48 GB L40S with stdout. $6.99 + tax for 150 min. No deposit.

Hosted MCP server `https://fetchgpu.com/mcp`, listed in the official MCP registry as `com.fetchgpu/gpu-sandbox`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare GPU memory and rates** (`developer.gpu_sandbox_list_gpus.get`): List five example GPU rates in ascending price order. Optional memory filter. Free, no account, no live inventory.
- **Estimate a GPU run** (`developer.gpu_sandbox_estimate_job_cost.get`): Get the cheapest illustrative USD estimate for a duration. Pass minVramGb to require memory, or gpuSku for a specific card. No need to list GPUs first. No charge or execution.
- **Check the fixed price and setup for a GPU session** (`developer.gpu_sandbox_get_session_offer.get`): Get the actual price, eligibility, offline limits and Claude Code MCP setup for a 48 GB NVIDIA L40S PyTorch session. Free to check. No inputs, availability check, purchase or execution.
