# Nexus — notas de trabalho

> Movido do CLAUDE.md em 03/12/2026 (texto original, sem cortes). O CLAUDE.md agora é só um índice; leia este arquivo antes de qualquer tarefa deste projeto.

## Nexus (pasta `nexus/`)
- Central de comando: `nexus/index.html`, publicada em https://claude.ai/artifact/6SYuGnMN62uD1UMRiFaZrm (republique o mesmo arquivo para manter o link).
- Dados ao vivo pela capacidade `mcp` (Shopify list-orders; Windsor_ai get_data para Meta Ads e Instagram @ruahwear_ 17841452465952355 e @augustosilva.p 17841407424879500). Chat via `sample`, voz via `tts`/`dictation`, execução via Claude Code Remote `create_session`.
- Banco do artifact: `estado/tarefas` (tarefas por projeto: ruah, aug, ml, pq, s360, bro) e `briefing/hoje` (gravado todo dia às 6h38 pela tarefa agendada "Nexus briefing diário").

## Nexus site próprio (sem login no Claude)
- https://nexusautomatic.vercel.app · Vercel publica a branch `main` · código em `nexus-site/` (front em `public/`, funções em `api/` reexportadas na raiz `api/`).
- Login por senha (`NEXUS_PASSWORD`, token HMAC com `NEXUS_SECRET`). Dados: `/api/shopify` (SHOPIFY_STORE/SHOPIFY_TOKEN), `/api/windsor` (WINDSOR_API_KEY), `/api/state` (Upstash Redis). `public/shim.js` emula `window.claude.use` para reaproveitar o Nexus.
- Versão celular (≤760px) no próprio `nexus/index.html`: cabeçalho compacto, abas fixas embaixo (Início, Conteúdo, Negócios, Agenda, Tendências…), cérebro como banner só no Início, microfone flutuante. Conteúdo separado por página do Instagram (abas @augustosilva.p e @ruahwear_; posts da RUAH têm `marca:"ruah"`).
- Sem chat (exige créditos da API da Anthropic). Ao mudar `nexus/index.html`, regenere `nexus-site/public/index.html`.
- Rotina diária sem IA: `nexus-site/lib/rotina.js` (montar), chamada por `api/cron.js` (crons no `vercel.json`, 9h UTC) e, sem briefing do dia, pelo `/api/briefing`. Fontes em `nexus-site/lib/fontes.js`. Histórico diário em `nexus:historico`; datas das tarefas em `nexus:tarefas_vistas`. Se `nexus:briefing_ia` for do dia, ele tem prioridade.
