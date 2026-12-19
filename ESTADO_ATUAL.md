# Estado atual dos projetos (03/12/2026)

> Atualize este arquivo ao fim de cada sessão: o que ficou pronto e o que está pendente.

## RUAH
- **Catálogo para lojistas** (EM PAUSA por decisão do Augusto em 15/12; `ruah/entregas/atacado/RUAH_catalogo_atacado.pdf`) pronto. Falta o Augusto confirmar:
  - (a) tamanho P no atacado;
  - (b) "sem consignação" e "avisar antes de anúncios" na política.
- **Campanha de Natal "Na Contramão"** (R$ 119,90, **preço já no ar na loja desde 08/12**): carrossel e stories prontos, sem data.
  - Lança quando os 2 influenciadores (2,1 mi e 1 mi) divulgarem.
  - Pendente: briefing para os influenciadores, cupom/link de cada um, Reel da campanha, desconto e barra na Shopify (como prévia), aviso aos lojistas.
  - **Atenção:** preparar estoque e produção para o pico de pedidos.
- **Vídeo de 1.000 seguidores v2 e linha do tempo v2: REPROVADOS** pelo Augusto em 15/12 ("não gostei desses vídeos").
- (linha do tempo: ver acima) Duas falas de qualidade ficaram fora, à espera de aprovação: "infinitamente superior" e "gramatura alta".
- **Anúncios:** recarregar a conta e retomar a campanha de seguidores com R$ 25–30 por dia (análise de 24/11).
- **FRETE (08/12):** a partir de agora é sempre pago pelo cliente. O Augusto vai tirar as tarifas grátis no painel. Com a Shopify conectada, falta: cálculo automático pelo CEP (Melhor Envio ou tabela por região), tirar a barra de frete da sacola e do anúncio (tema não publicado + prévia) e atualizar a página "Trocas e envios". A Shopify estava desconectada (login expirado) em 08/12.
- **Shopify:** preencher o "Custo por item" (R$ 51,05) quando o Augusto autorizar.

- **Anúncio de vendas (15/12): ATIVO.** Conjunto novo otimizando para Adicionar ao carrinho, R$ 30/dia até 24/12, anúncios D, E, F, G. A campanha antiga "Natal na contramão" (só visitas, levava para a home) foi pausada. Detalhes: `ruah/anuncios/CAMPANHA_VENDAS_NATAL_2026-12-09.md`.
  - **Feito pelo Augusto em 15/12:** preço comparativo de R$ 149,90 e tamanho P disponível.
  - **Banner da home:** a v1 (`banner_home_*.jpg`) foi REPROVADA em 15/12. Refazer.
  - **Briefing dos influenciadores:** `ruah/entregas/influenciadores/` (PDF + mensagem de WhatsApp, 3 roteiros de Reel). Falta: nomes, data do dia D, cupom.
  - **Estoque:** não é problema (Augusto, 15/12). **Frete pelo CEP:** já está ok (Augusto, 15/12).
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


## RUAH · tema de teste "Nix" (15/12)
- Tema Shopify com o esqueleto e a animação do pacote Nix e o conteúdo da RUAH: `ruah/tema_nix/` (fonte) e `ruah/entregas/tema_nix/RUAH_tema_nix_teste.zip` (pronto para subir).
- Hero com as 4 camisetas (troca com o sopro), sacola ligada ao carrinho real, páginas de produto com as fotos da Shopify, checkout da Shopify.
- NÃO subido ainda: a Shopify pediu login de novo no conector. Subir como tema NÃO publicado (Loja virtual > Temas > Adicionar tema > Carregar zip).
- Gerar de novo: `cd ruah/tema_nix && npm install && npm run tema`. Prévia local: `node scripts/previa.mjs <products.json>`.

## RUAH · auditoria da loja para os influenciadores (16/12)
Contexto: 2 inícios de checkout em 16/12 e nenhuma venda. Auditoria feita pelo lado do cliente (iPhone simulado + curl no carrinho). Carregamento < 2 s; visual ok.
**Causa provável:** a página do produto promete "FRETE GRÁTIS a partir de R$ 250", mas o checkout cobra frete mesmo assim (SP: 3 camisetas/R$ 359,70 → PAC R$ 19,71, Sedex R$ 28,14). A política diz "fixo por região", mas o frete é calculado por transportadora.
**Próximos passos (precisam do admin da Shopify; o conector pedia novo login):**
1. Frete: ativar grátis de verdade (≥ R$ 250 S/SE/CO, ≥ R$ 380 N/NE) OU tirar a promessa da página do produto e da política. Augusto decide.
2. Cupom por influenciador (nomes a receber).
3. Tirar o bloco vazio "QUEM JÁ CARREGA / AVALIAÇÕES" da página do produto.
4. Política de envio: tirar "produzida em até 48 horas" (o prazo é interno).
5. Faixa honesta de prazo para o Natal (postagem em até 3 dias úteis + Sedex de 4–5 dias).
6. Checkouts abandonados: contatar os 2 de 16/12 e conferir o e-mail automático de checkout abandonado.
7. Imagem 2 do produto diz "Malha suedine premium" (afirmação não aprovada; aguarda aprovação).
Não criar checkout de teste sem perguntar (infla a métrica de início de checkout).

**Atualização 16/12 (Shopify reconectada):**
- Causa real do frete: a Shopify tem frete fixo + grátis ≥ R$ 250/380, mas o app **Frenet** esconde essas opções e só mostra PAC/Jadlog/Sedex pagos. Augusto decidiu **não usar mais frete grátis**.
- Os 2 checkouts de 16/12 não deixaram e-mail (saíram na 1ª tela); não há o que recuperar.
- Conector sem permissão para políticas: Augusto troca à mão a Política de envio ("fixo por região" → calculado pela transportadora; tirar "produzida em até 48 horas").
- Tema Nix v2 = "ruah-tema-nix-teste" (id 192225280280, não publicado). Adicionado: Pix/12x, tabela de medidas, 1ª troca de tamanho por nossa conta, WhatsApp de tamanho, barra fixa de compra no celular, linha de confiança na sacola. O Nix não promete frete grátis nem tem bloco de avaliações.
- Tema publicado ("Animações e compra") ainda promete frete grátis (faixa do topo, selo e "Envio e trocas" do produto, barra da sacola): some quando o Nix for publicado.

## 16/12 (tarde): campanha e calculadora de frete
- **Campanha (conjunto Carrinho):** 15/12 R$ 27 → 28 cliques, 4 carrinhos, 2 checkouts (anúncio E puxa quase tudo). 16/12 até a tarde: R$ 20 → 15 cliques, 0 carrinho. Botão de compra testado e funcionando. Revisão pela regra em 17/12 (R$ 60 gastos).
- **Gargalo:** 3 checkouts em 15/12 e nenhuma compra. Provável susto com o frete no fim.
- **Tema "RUAH — Frete no produto (prévia)"** (id 192269058328), cópia do "Animações e compra" (que voltou a ser o publicado):
  - calculadora de frete na página do produto (estimativa por estado com cotações reais da Frenet de 16/12) e na sacola lateral e página da sacola (cotação real pelo CEP);
  - tirada a promessa de frete grátis (selo "FRETE GRÁTIS a partir de R$ 250" virou "ENVIO para todo o Brasil"; barra "faltam R$ X para o frete grátis" da sacola removida).
  - Aguardando o Augusto conferir e publicar. Prévias em `ruah/entregas/frete/`.
- **Frete real (1 peça):** do mais barato, R$ 8,81 (Curitiba) a R$ 19,28 (Norte/Nordeste); Sedex de R$ 9,32 a R$ 54,53.
- **17/12:** Augusto publicou o "Frete no produto" (agora é o tema no ar). Nova cópia **"RUAH — Fundo branco (prévia)"** (id 192278987032): fundo do site branco (#FFFFFF) no lugar do creme; as fotos e os banners com fundo bone ficam como estão (regra: peça preta em fundo bone). Aguardando aprovação.
- **17/12 (correção):** o tema certo era o **SEO Raio-X**. Criada a cópia **"RUAH — SEO Raio-X + frete (prévia)"** (id 192282362136): fundo branco (já era do SEO Raio-X), sem promessa de frete grátis e com a calculadora de frete no produto, na sacola lateral e na página da sacola. Testada no celular e no computador. Aguardando o Augusto publicar. As cópias "Frete no produto" (no ar) e "Fundo branco" foram feitas sobre o tema errado.
- **18/12:** "SEO Raio-X + frete" está no ar (o computador do Augusto mostrava outro tema por causa do cookie de prévia). Teste do checkout: funciona (frete Frenet, cartão, PIX, boleto). Campanha 15–18/12: R$ 108,78, 119 cliques, 12 carrinhos, 3 checkouts, 0 vendas; quem abre o checkout sai antes de pôr o e-mail.
- **Tema "RUAH — Contato na sacola (prévia)"** (id 192344883480), cópia do ativo: campo opcional de e-mail na sacola lateral e na página da sacola; ao finalizar, abre o checkout já com e-mail e CEP (link de carrinho da Shopify), para registrar checkout abandonado. Testado. Aguardando o Augusto publicar e ativar no admin: recuperação de checkout abandonado + contato "telefone ou e-mail". Os testes deixaram checkouts com teste.ruah@example.com (ignorar).

### 19/12 — RUAH remarketing de Natal
- Cupom **VOLTEI** criado e ativo na Shopify: frete grátis até R$ 20 (cobre o Mini Envios em todo o Brasil), 1 uso por cliente, de 19/12 a 24/12 23:59.
- Anúncios D, F e G pausados no conjunto 120250518830740301. Só o E segue ativo (R$ 30/dia).
- Conjunto de remarketing (R$ 15/dia até 24/12) BLOQUEADO: a conta 2605987693207765 ainda não aceitou os Termos de Públicos Personalizados da Meta (erro 2663). O Augusto precisa aceitar em facebook.com/customaudiences/app/tos/?act=2605987693207765. Depois: criar os públicos "Visitou o site 30d" (PageView) e "Compradores 180d" (Purchase, para excluir), o conjunto e o anúncio com o vídeo do E e o texto do VOLTEI.
- Variação do E (outro primeiro segundo): pendente.
- Dados do E para o remarketing: video_id 1031897156634485, título "R$ 119,90 · por tempo limitado".
