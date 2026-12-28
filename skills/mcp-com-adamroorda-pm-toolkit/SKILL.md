# Adam Roorda's PM Toolkit

48 free PM tools an AI assistant can run: discovery, prioritization, AI checks, roadmaps and KPIs

Hosted MCP server `https://adamroorda.com/mcp`, listed in the official MCP registry as `com.adamroorda/pm-toolkit`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the PM toolkit's tools** (`tools.pm_toolkit_list_tools.get`): Finds the right product management tool for a task, such as ranking features, sizing a market, writing a PRD, planning a sprint, building an AI agent team or tracking KPIs. Lists the 48 tools in Adam Roorda's free product management toolkit by stage, each with its id, what it does, who it's for, what it covers, links to the live tool, its Markdown template and a sample report, and whether this server can run it. Optionally filter by stage.
- **Get a tool's Markdown template** (`tools.pm_toolkit_get_template.get`): Explains how a product management method works, such as RICE scoring, Kano analysis, jobs to be done or planning poker. Returns the Markdown template for one toolkit tool: what it's for, who it's for, how to use it, how its method works, and a worked example with made-up numbers.
- **Get a tool's sample input** (`tools.pm_toolkit_get_sample_input.get`): Returns the made-up example a runnable tool opens with, as JSON. It shows the exact input shape run_tool expects for that tool. Edit it with the user's own data, then pass it to run_tool. Tools that build on other tools (journey, stakeholders, roi, prd, backlog, sprint, velocity, northstar, roadmap, agents, update, okr, deps, retro, launch, experiments, evals, agentteam) take one key per tool, like { roi, initiatives, risks, market }; the keys other than the tool's own are optional.
