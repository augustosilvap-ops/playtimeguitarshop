# Estado atual dos projetos (03/12/2026)

> Atualize este arquivo ao fim de cada sessão: o que ficou pronto e o que está pendente.

## RUAH
- **Catálogo para lojistas** (`ruah/entregas/atacado/RUAH_catalogo_atacado.pdf`) pronto. Falta o Augusto confirmar:
  - (a) tamanho P no atacado;
  - (b) "sem consignação" e "avisar antes de anúncios" na política.
- **Campanha de Natal "Na Contramão"** (R$ 119,90, **preço já no ar na loja desde 08/12**): carrossel e stories prontos, sem data.
  - Lança quando os 2 influenciadores (2,1 mi e 1 mi) divulgarem.
  - Pendente: briefing para os influenciadores, cupom/link de cada um, Reel da campanha, desconto e barra na Shopify (como prévia), aviso aos lojistas.
  - **Atenção:** preparar estoque e produção para o pico de pedidos.
- **Vídeo de 1.000 seguidores v2** (filmagem real): aguardando aprovação.
- **Linha do tempo das camisetas v2:** aguardando aprovação. Duas falas de qualidade ficaram fora, à espera de aprovação: "infinitamente superior" e "gramatura alta".
- **Anúncios:** recarregar a conta e retomar a campanha de seguidores com R$ 25–30 por dia (análise de 24/11).
- **FRETE (08/12):** a partir de agora é sempre pago pelo cliente. O Augusto vai tirar as tarifas grátis no painel. Com a Shopify conectada, falta: cálculo automático pelo CEP (Melhor Envio ou tabela por região), tirar a barra de frete da sacola e do anúncio (tema não publicado + prévia) e atualizar a página "Trocas e envios". A Shopify estava desconectada (login expirado) em 08/12.
- **Shopify:** preencher o "Custo por item" (R$ 51,05) quando o Augusto autorizar.

- **Anúncio de vendas (15/12): ATIVO.** Conjunto novo otimizando para Adicionar ao carrinho, R$ 30/dia até 24/12, anúncios D, E, F, G. A campanha antiga "Natal na contramão" (só visitas, levava para a home) foi pausada. Detalhes: `ruah/anuncios/CAMPANHA_VENDAS_NATAL_2026-12-09.md`.
  - **Feito pelo Augusto em 15/12:** preço comparativo de R$ 149,90 e tamanho P disponível.
  - **Pendente:** banner do Natal na home (`ruah/entregas/natal_contramao/banner_home_*.jpg`, o Augusto põe pelo editor do tema).
  - **Revisão em 17/12:** pausar criativo com ~R$ 30 gastos e nenhum carrinho.
  - **Windsor:** agora no plano grátis, só com a conta de anúncios conectada (sem Instagram).

## @augustosilva.p
- **Reel do sistema do espetáculo (Seduca):** v1 pronta (1min58), aguardando avaliação. Opção de versão de 60 s.
- **Reels de teste com poucas visualizações:** foi oferecida a reescrita dos ganchos e legendas.

## Caos Insano BR
- **Paulinho o LOKO:** os 10 cortes foram publicados no IG (26–28/11) e enviados ao YouTube, privados até a auditoria da API. Para publicar, o Augusto troca para Público no app.
- **c08 (pescaria):** enviado em 28/11 às 12h. Até a última conferência ainda não aparecia nos dados; o Augusto deve olhar no perfil.
- **Pendências:**
  - próxima live autorizada para novos cortes;
  - terminar o app do TikTok;
  - formulário de auditoria do YouTube.

## Nexus
- **Rotina diária sem IA (03/12):** a rotina agendada da Vercel (`/api/cron`, 6h de Brasília) grava o briefing com notícias, pedidos e faturamento da RUAH, Meta Ads, seguidores, tarefas e alertas (envio atrasado, estoque baixo, anúncios parados, tarefa parada há 7 dias). Está na `main`.
- A tarefa agendada "Nexus briefing diário" (que gastava tokens) foi **desligada**, não apagada. O Nexus dentro do Claude deixou de receber briefing; o site recebe.
- Pendente com o Augusto, na Vercel: criar `CRON_SECRET` e dar `read_products` ao app da Shopify (alerta de estoque).
- Próxima etapa: relatório semanal e fila de publicação com aprovação.

## Outras frentes
- Mercado Livre, Pequeninos do Reino, Sales360Pro e Brothers Supply: sem novidades nesta sessão. Ver `OUTRAS_FRENTES.md`.

## Como começar uma sessão nova (copie e cole)
> Projeto **RUAH**. Leia `CLAUDE.md`, `ruah/LEIA_PRIMEIRO_RUAH.md`, `ruah/NOTAS_CLAUDE_RUAH.md` e a parte da RUAH em `ESTADO_ATUAL.md`. Tarefa: …

Para os outros projetos, troque o nome e o arquivo:
- **@augustosilva.p:** `augusto/LEIA_PRIMEIRO.md`
- **Caos Insano:** `gta6/LEIA_PRIMEIRO.md`
- **Nexus:** `nexus/LEIA_PRIMEIRO.md`
- **Outras frentes:** `OUTRAS_FRENTES.md`

Ao terminar, peça: *"atualize o ESTADO_ATUAL.md e faça o commit"*.
