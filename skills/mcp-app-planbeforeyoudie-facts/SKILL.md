# Plan Before You Die facts

Checked US family-readiness facts with official sources: forms, state rules and deadlines.

Hosted MCP server `https://planbeforeyoudie.app/mcp`, listed in the official MCP registry as `app.planbeforeyoudie/facts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read a state reference row** (`tools.facts_state_rules.get`): Return the complete published state row, conditions and source passages, each with its official source and the date it was checked. Topics: death_certificates (death certificates), small_estate (small estate limits), estate_tax (estate and inheritance tax), unclaimed_money (unclaimed money), advance_directive_forms (advance directive forms), caregiver_programs (paid family caregiver programs), intestacy (who inherits without a will, from each state intestacy statute). This reference does not decide eligibility, a share of an estate, or any individual legal result.
- **Inherited IRA rule and schedule** (`tools.facts_inherited_ira_rule.get`): Use the existing sourced calculator. Returns review conditions and timing. Dollar amounts require an optional prior December 31 balance. It does not choose a spouse option or an election.
- **Read agency permission routes** (`tools.facts_agency_permissions.get`): Return the published agency routes with forms, conditions, incapacity and death limits. The situation selects a reading focus and never grants authority.
