# Calcula Impostos

IBS, CBS, cClassTrib, NCM, NBS e Simples (LC 214) grátis. Brazilian tax reform MCP (no login).

Hosted MCP server `https://calculaimpostos.com.br/mcp`, listed in the official MCP registry as `br.com.calculaimpostos/calcula-impostos`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar cClassTrib por palavra** (`tools.calcula_impostos_buscar_cclasstrib.get`): Procura códigos cClassTrib do IBS e da CBS pela descrição (ex.: 'educação', 'cesta básica', 'exportação') ou pelo CST (3 dígitos). Devolve os códigos e o resumo de cada um.
- **Simular a reforma de 2026 a 2033** (`tools.calcula_impostos_simular_reforma.get`): Estimativa, ano a ano, do imposto sobre o consumo de uma empresa do Lucro Presumido ou Real com IBS e CBS (preço final igual ao de hoje, crédito das compras). Devolve os 8 anos, o preço que mantém a sobra em 2033 e as premissas.
- **Simples: IBS e CBS no DAS ou por fora** (`tools.calcula_impostos_simples_por_dentro_ou_por_fo.get`): Compara, para 2027, ficar com IBS e CBS dentro do DAS ou recolher pelo regime regular, com as tabelas novas do Simples (LC 214, Anexos XVIII a XXII). Devolve a sobra mensal nos dois caminhos e o ponto de virada.
- **Simples, Lucro Presumido ou Lucro Real** (`tools.calcula_impostos_comparar_regimes.get`): Põe a mesma empresa no Simples Nacional, no Lucro Presumido e no Lucro Real e compara os tributos por mês (DAS, PIS/Cofins, ICMS/ISS, CBS, IBS, IRPJ, CSLL e INSS da folha) hoje (2026), em 2027 com a CBS e em 2033. Inclui fator R, o acréscimo de presunção de 10% em 2026 (LC 224/2025) e de 20% de 2027 em diante (LC 239/2026).
- **Alíquota da CBS em 2027** (`tools.calcula_impostos_aliquota_cbs_2027.get`): Estado atual da alíquota de referência da CBS para 2027 (cálculo do TCU, resolução do Senado), a alíquota cobrada em 2027 e 2028, os prazos e as fontes.
- **Calcular DAS do Simples Nacional e Fator R** (`tools.calcula_impostos_calcular_simples_nacional.get`): Calcula o DAS mensal, a alíquota efetiva, a faixa e a partilha por tributo (incluindo CBS e IBS nos anos da LC 214: 2026, 2027, 2029 ou 2033). Quando informado `folha_12m`, calcula também o Fator R (Anexo III vs Anexo V), a economia e o pró-labore mínimo para atingir 28%.
