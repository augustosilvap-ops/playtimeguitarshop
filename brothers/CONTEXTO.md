# Brothers Supply — contexto do projeto

> Projeto registrado em 14/11/2026. **Contexto ainda não enviado pelo Augusto.** Preencher assim que chegar.

## Perguntas para completar
1. O que é a Brothers Supply (produto/serviço, segmento) e qual o papel do Augusto?
2. Canais: site, loja (Shopify/Nuvemshop/outro), marketplace, Instagram (@?), WhatsApp?
3. Público e posicionamento; identidade visual (logo, cores, fontes).
4. Fornecedores, estoque, logística.
5. Números atuais (vendas, faturamento, seguidores) e metas.
6. O que precisa de ajuda agora (prioridades) e quais ferramentas/conexões existem (Windsor, Meta Ads, etc.).

## Status
- Pasta e card no Nexus criados; tarefas iniciais: enviar contexto, definir canais e prioridades.

## Reels rebranding (05/12/2026)
- `brothers/reels_rebranding/`: projeto Remotion do Reels do rebranding (Garimpo do Zoom → Brothers Supply). Vídeo bruto `IMG_8429.MOV` (HDR, 28 s, Gabriel Zoom + Augusto) fica fora do git; gerar `public/footage.mp4` (SDR, tonemap) e `public/voice.m4a` antes de renderizar.
- Render: `npx remotion render src/index.ts Reel out/reel_bgm.mp4 --concurrency=3` (e `--props={"bgm":false}` para versão sem trilha); depois normalizar o áudio para -14 LUFS.
- Versão 1 (ffmpeg + legenda) aprovada; versão 2 "cinematic" com abertura, reveal no drop da trilha e cartela final.
