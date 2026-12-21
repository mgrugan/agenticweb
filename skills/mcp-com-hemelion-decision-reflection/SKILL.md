# Hemelion Decision and Pattern Reflection

Native Clarity decision mapping, MindScan episode reflection, and read-only evidence tools.

Hosted MCP server `https://www.hemelion.com/mcp`, listed in the official MCP registry as `com.hemelion/decision-reflection`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Choose a reflection mode** (`tools.decision_reflection_hemelion_choose_reflection_m.get`): Use this when someone wants to choose between Clarity decision mapping for a difficult decision and MindScan single-episode reflection for a response they suspect may recur. Returns a no-charge reflection mode, a clarifying question, or a safety boundary. Do not use for diagnosis, emergencies, or legal, medical, financial, hiring, or insurance decisions.
- **Assess decision readiness** (`tools.decision_reflection_hemelion_assess_decision_rea.get`): Use this when a person has a non-regulated decision and wants to know whether to protect the downside, run a bounded test, or close the evidence window. Uses four 1–5 ratings and returns a transparent rule. Do not use for emergencies or professional legal, medical, or financial advice.
- **Continue with a private Hemelion scan** (`tools.decision_reflection_hemelion_create_scan_handoff.get`): Use this only after the person has chosen Clarity, MindScan, or asked Hemelion to show both. Creates a short-lived confirmation link to a Hemelion website scan with a no-charge limited preview. Never put the person’s question, decision, symptoms, answers, or other personal text into this tool—the input accepts only product and language. The tool does not execute a full scan, expose checkout, unlock a report, or transfer later scan data.
- **Inspect Hemelion method and evidence** (`tools.decision_reflection_hemelion_get_method_and_evid.get`): Use this when someone asks what Hemelion measures, how it differs from a generic AI chat, what it can and cannot claim, or whether its research is published. Returns the versioned public method and evidence links. Do not describe Hemelion as clinically validated or as guaranteeing outcomes.
