# TreinoAI

Calculadoras de treino, nutrição e negócio para personal trainers e busca na TreinoAI Academy.

Hosted MCP server `https://www.treinoai.com.br/mcp`, listed in the official MCP registry as `br.com.treinoai/treinoai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calcular TMB** (`tools.treinoai_calcular_tmb.get`): Taxa metabólica basal (TMB): as calorias que o corpo gasta em repouso absoluto, por Mifflin-St Jeor (1990) e Harris-Benedict revisada (1984).
- **Calcular gasto calórico diário** (`tools.treinoai_calcular_gasto_calorico.get`): Gasto calórico diário total (TDEE): a TMB por Mifflin-St Jeor multiplicada pelo fator de atividade, com as metas de calorias para emagrecer (−20%), manter e ganhar massa (+10%).
- **Calcular macros** (`tools.treinoai_calcular_macros.get`): Divide uma meta diária de calorias em gramas de proteína (2 g/kg para emagrecer, 1,8 g/kg nos outros objetivos), gordura (25% das calorias) e carboidrato (o restante).
- **Calcular proteína por dia** (`tools.treinoai_calcular_proteina.get`): Faixa de proteína por dia para o peso e o objetivo, em g/kg, com a meta intermediária dividida em 4 ou 5 refeições.
- **Calcular água por dia** (`tools.treinoai_calcular_agua.get`): Litros de água por dia: 35 ml por kg de peso, mais 600 ml por hora de treino, mais 10% em clima quente. Resultado em litros e em copos de 250 ml.
- **Calcular déficit calórico** (`tools.treinoai_calcular_deficit_calorico.get`): Calorias por dia para emagrecer com um déficit de 10% a 30% sobre o gasto diário (Mifflin-St Jeor × fator de atividade), a perda estimada por semana e, com o peso-meta, em quantas semanas chega lá.
