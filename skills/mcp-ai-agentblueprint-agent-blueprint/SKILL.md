# Agent Blueprint

Measured agent costs, a one-page agent summary check, and an offline access map. No sign-in.

Hosted MCP server `https://agentblueprint.ai/mcp`, listed in the official MCP registry as `ai.agentblueprint/agent-blueprint`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List measured agent jobs** (`places.agent_blueprint_list_benchmark_jobs.get`): Lists the ten everyday jobs in Agent Blueprint's measured agent cost benchmark (2 November 2026): what each job was, how big its input was, and the typical and worst-case tokens and dollar cost measured over five runs each on Claude Code and Codex. Use it to find the benchmark job closest to a task someone wants an agent to do, before estimating that task's cost.
- **Estimate an agent task's cost** (`places.agent_blueprint_estimate_agent_cost.get`): Estimates the tokens and dollar cost of an AI agent task from the measured benchmark job closest to it. For jobs where cost grows with how much the agent reads, give the size of the real input and it scales the reading part while keeping the agent's fixed overhead. Returns a typical and a budget (worst-case) figure per run and, if runs per month are given, per month. Uses the benchmark-day prices unless current prices are passed. The result is an estimate from small test jobs, not a quote.
