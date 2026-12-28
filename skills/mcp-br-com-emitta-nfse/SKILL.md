# Emitta: NFS-e e orçamento de serviço

NFS-e e impostos do serviço no Brasil, grátis e sem login: ISS, Simples, CNPJ, retenções e XML.

Hosted MCP server `https://mcp.emitta.com.br/mcp`, listed in the official MCP registry as `br.com.emitta/nfse`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prazos e regras da NFS-e** (`tools.nfse_prazos_e_regras_nfse.get`): Explica como emitir nota de serviço no padrão nacional: Emissor Nacional, gov.br prata ou ouro, quando precisa de certificado, a regra em vigor desde 01/11/2026 para ME e EPP do Simples, o início da cobrança de CBS e IBS em 01/03/2027, as notas de locação, condomínio e bens imateriais a partir de 01/03/2027 e os guias com o passo a passo.
- **Como emitir uma NFS-e pelo Emitta** (`tools.nfse_comecar_no_emitta.get`): Diz como emitir uma NFS-e pelo Emitta, passo a passo. Este conector não emite nota. A resposta mostra antes o Emissor Nacional, gratuito, do governo, a nota do MEI para pessoa física a partir de 2027 e o Emissor Nacional obrigatório para ME e EPP do Simples.
- **Dúvidas de imposto do serviço** (`tools.nfse_duvida_de_imposto_do_servico.get`): Responde dúvidas de imposto de quem presta serviço no Brasil, com dados oficiais e a data de cada base: (1) a alíquota de ISS de um serviço num município (arquivo de alíquotas do Portal da NFS-e); (2) o Simples Nacional de serviço, Anexos III, IV e V: anexo (III ou V pelo fator r; IV para advocacia, limpeza, conservação, vigilância, obras e construção, paisagismo e decoração de interiores), faixa e alíquota efetiva a partir do faturamento de 12 meses (LC 123/2006), e o DAS do mês quando há a receita do mês; no MEI, dá o limite de faturamento e de empregados do ano e a regra da nota para pessoa
