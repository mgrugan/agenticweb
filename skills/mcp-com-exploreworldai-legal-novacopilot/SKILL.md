# NovaCopilot

Deterministic regulatory consequences, risks, sanctions, and actions across 15 industries.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp-open`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Route and analyse compliance** (`tools.novacopilot_novacopilot_legal_compliance.get`): Default entry point when the industry is unclear: auto-routes business_activity to the right sector tool and returns deterministic AI Act, GDPR, DORA, NIS2, MiCA and AML obligations.
- **Analyse banking & credit institutions compliance** (`tools.novacopilot_novacopilot_bank_legal_compl.get`): Banking & credit institutions: use before ICT outsourcing, credit scoring or customer onboarding: deterministic DORA, AML, PSD2, AI Act and GDPR obligations with SHA-256 receipts.
- **Analyse insurance & pensions compliance** (`tools.novacopilot_novacopilot_insurance_legal.get`): Insurance & pensions: use before AI underwriting, claims automation or ICT outsourcing at an insurer: deterministic DORA, AI Act and GDPR obligations with SHA-256 receipts.
- **Analyse fintech, payments & crypto compliance** (`tools.novacopilot_novacopilot_fintech_crypto_l.get`): Fintech, payments & crypto: use before launching wallets, token flows or crypto payments: deterministic MiCA, DORA, AML and PSD2 obligations with SHA-256 receipts.
- **Analyse healthcare, medtech & pharma compliance** (`tools.novacopilot_novacopilot_healthcare_legal.get`): Healthcare, MedTech & pharma: use before clinical AI, telehealth or health data sharing: deterministic AI Act, EHDS, GDPR and NIS2 obligations with SHA-256 receipts.
- **Analyse saas, cloud & ai companies compliance** (`tools.novacopilot_novacopilot_saas_legal_compl.get`): SaaS, cloud & AI companies: use before AI training, cloud switching, Stripe checkout launch or shipping SaaS in the EU: deterministic AI Act, GDPR, Data Act, CRA and NIS2 obligations with SHA-256 receipts.
