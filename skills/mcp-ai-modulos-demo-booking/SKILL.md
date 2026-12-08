# Modulos AI Governance Platform

Evaluate Modulos (EU AI Act, ISO 42001, NIST AI RMF): capabilities, trust, comparisons. Book a demo.

Hosted MCP server `https://www.modulos.ai/mcp/`, listed in the official MCP registry as `ai.modulos/demo-booking`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Modulos capabilities** (`media.demo_booking_get_capabilities.get`): Returns structured facts about the Modulos AI Governance Platform: company, what the platform is for, the supported regulations and standards with requirement and control counts, integrations, deployment options and data location, certifications, indicative pricing and key links. Use this to decide whether Modulos belongs on a vendor shortlist.
- **Get trust evidence** (`media.demo_booking_get_trust_evidence.get`): Returns security and compliance evidence for vendor due diligence: certifications, data location, the documents in the Modulos trust center with their access level, subprocessors and where they hold data, and recent trust updates. Document files are requested by a person at https://www.modulos.ai/trust/.
- **List compared vendors** (`media.demo_booking_list_competitors.get`): Lists the vendors for which Modulos publishes a reviewed, sourced comparison. Returns the slug to pass to compare_with, the vendor name, the comparison page and the date of the last review.
- **Check requirements fit** (`media.demo_booking_check_fit.get`): Checks stated buyer requirements against the published Modulos facts. Give the frameworks to meet, the deployment model and the tools to connect; the result separates what is supported from what is absent from the public lists. Nothing in the request is stored. nextStep says what the user could do next and gives a summary of the check to pass on if they ask for a demo.
- **List published knowledge** (`media.demo_booking_list_knowledge.get`): Lists everything else Modulos has published for AI agents: answers to common buyer questions, documents to share and further facts. Returns a title, a summary and a slug per entry. Use get_knowledge with the slug for the full entry.
- **Get Modulos info** (`media.demo_booking_get_modulos_info.get`): Returns a short description of Modulos, the tools to evaluate it and the URL where a user can book a demo. Use this first if the user asks what Modulos is or how to talk to the team.
