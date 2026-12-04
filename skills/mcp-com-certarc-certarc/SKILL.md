# CertArc

Free CISM, CISSP, CISA, AAISM and AAIA practice questions, and read-only access to your study.

Hosted MCP server `https://certarc.com/mcp/claude`, listed in the official MCP registry as `com.certarc/certarc`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Practice question** (`tools.certarc_practice_question.get`): Use this when someone wants CISM, CISSP, CISA, AAISM, or AAIA practice questions or sample exam questions, or asks for a quiz or to "test me". No account needed. Returns one scenario question from CertArc's free public practice set: the scenario, its options and a question ID, never the answer. The answer and CertArc's explanations come only from checking the learner's chosen option. Not for real exam questions.
- **Exam domains** (`tools.certarc_get_exam_domains.get`): Use this when someone asks what the CISM, CISSP, CISA, AAISM, or AAIA exam covers. No account needed. Returns the exam domains and their weights, with links to CertArc's public guides and, where it has one, its free practice set. Not for personal progress.
