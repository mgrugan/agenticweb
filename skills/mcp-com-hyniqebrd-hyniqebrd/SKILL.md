# HyniqeBRD

AI business analyst: turns notes and transcripts into user stories traced to their source

Hosted MCP server `https://mcp.hyniqebrd.com/mcp`, listed in the official MCP registry as `com.hyniqebrd/hyniqebrd`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Start a HyniqeBRD task** (`tools.hyniqebrd_hyniqebrd_start_task.get`): Get the HyniqeBRD method for one business-analysis task: turn meeting notes, transcripts or emails into evidence-linked user stories where every requirement traces to who said it ("stories"); write UAT test cases from those stories ("uat_tests"); draw the process flow ("process_flow"); or build a source-to-target data mapping spec ("data_mapping"). Call this first whenever the user wants requirements, user stories, acceptance criteria, a BRD, UAT tests, a process flow or a data mapping from their material, then follow the method it returns.
- **Get sample input** (`tools.hyniqebrd_hyniqebrd_sample_input.get`): Get invented sample material to try HyniqeBRD without real data: "meeting_notes" (a custody SSI portal workshop transcript) or "data_mapping" (a payment migration source spec, target schema, emails and sample records).
