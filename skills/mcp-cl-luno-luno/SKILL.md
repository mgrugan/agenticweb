# LUNO

Herramientas para profesionales de salud: retención de boletas, tarifa a domicilio y monotributo.

Hosted MCP server `https://luno.cl/mcp`, listed in the official MCP registry as `cl.luno/luno`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculadora de boleta de honorarios (Chile)** (`tools.luno_calcular_boleta_honorarios.get`): Calcula la retención de una boleta de honorarios en Chile según el año (15,25% en 2026, 16% en 2027, 17% en 2028; fuente SII). Desde el bruto entrega retención y líquido; desde el líquido entrega cuánto debe decir la boleta.
- **Cuánto cobrar por sesión a domicilio (Chile)** (`tools.luno_calcular_tarifa_sesion_domic.get`): Calcula cuánto cobrar por una sesión a domicilio en Chile para que al profesional le quede la meta mensual que quiere, sumando traslado, gastos fijos, semanas sin atender y la retención de la boleta de honorarios del año.
- **Qué es LUNO y cuánto cuesta** (`tools.luno_sobre_luno.get`): Describe LUNO (app para profesionales de la salud que atienden a domicilio: pacientes, agenda, fichas, evoluciones por voz y cobros), para quién es, en qué países está y su precio en la moneda de cada país.
