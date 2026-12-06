# Develop Brasil

Brazilian business tools: CNPJ, CEP, NCM, NFS-e, Simples, MEI, CLT payroll, IBS/CBS tax reform.

Hosted MCP server `https://plugins.developsistemas.com/brasil/mcp`, listed in the official MCP registry as `com.developsistemas.plugins/develop-brasil`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Preciso emitir nota? Qual?** (`tools.develop_brasil_qual_nota_emitir.get`): Use quando a pessoa pergunta se precisa emitir nota fiscal, qual nota (NFS-e de serviço, NF-e ou NFC-e de produto, nota avulsa), onde emitir, se precisa de certificado digital, o que muda para o MEI em 2027 ("MEI vai ser obrigado a emitir nota em 2027?", "MEI precisa dar nota para pessoa física?", "ME do Simples pode usar o sistema da prefeitura?") ou qual o prazo para cancelar. Responde pela regra oficial (Lei Complementar 123, resoluções do Comitê Gestor do Simples, inclusive a CGSN 195/2026, e normas da NFS-e Nacional), conforme o tipo de empresa, o que vende, para quem e a data. Não emite 
- **Emissor da NFS-e: está no ar? Minha cidade usa?** (`tools.develop_brasil_emissor_nfse_situacao.get`): Use quando a pessoa pergunta se o Emissor Nacional da NFS-e (nota fiscal de serviço) está fora do ar, lento ou com problema agora, ou se a cidade dela já emite pelo sistema nacional ou ainda pelo da prefeitura ("o emissor nacional caiu?", "minha cidade usa a nota nacional?", "onde o MEI de Campinas emite nota?"). Testa na hora o site do emissor, a consulta pública e a API, mostra paradas avisadas pelo governo e lê a lista oficial de municípios aderentes. Não emite nota.
