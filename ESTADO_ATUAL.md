# Estado atual dos projetos (03/12/2026)

> Atualize este arquivo ao fim de cada sessão: o que ficou pronto e o que está pendente.

## RUAH
- **08/12:** Augusto aprovou o Reel "Natal na contramão" (`ruah/entregas/reels_dez/`) e mandou: (1) preço R$ 119,90 com R$ 149,90 riscado nas 4 camisetas; (2) linha "NATAL NA CONTRAMÃO · TODA A COLEÇÃO POR R$ 119,90" na barra de anúncios; (3) ACABAR com o frete grátis (taxas, barra da sacola e anúncio). Tudo pendente porque o conector da Shopify pediu novo login. Segurar o Reel até o site estar certo.
- **Catálogo para lojistas** (`ruah/entregas/atacado/RUAH_catalogo_atacado.pdf`) pronto. Falta o Augusto confirmar:
  - (a) tamanho P no atacado;
  - (b) "sem consignação" e "avisar antes de anúncios" na política.
- **Campanha de Natal "Na Contramão"** (R$ 119,90): carrossel e stories prontos, sem data.
  - Lança quando os 2 influenciadores (2,1 mi e 1 mi) divulgarem.
  - Pendente: briefing para os influenciadores, cupom/link de cada um, Reel da campanha, desconto e barra na Shopify (como prévia), aviso aos lojistas.
  - **Atenção:** preparar estoque e produção para o pico de pedidos.
- **Vídeo de 1.000 seguidores v2** (filmagem real): aguardando aprovação.
- **Linha do tempo das camisetas v2:** aguardando aprovação. Duas falas de qualidade ficaram fora, à espera de aprovação: "infinitamente superior" e "gramatura alta".
- **Anúncios:** recarregar a conta e retomar a campanha de seguidores com R$ 25–30 por dia (análise de 24/11).
- **Loja repaginada (03/12):** tema de prévia "RUAH — Animações e compra (prévia)" (ID 191794446616, NÃO publicado), cópia do tema no ar. Usa só as mockups aprovadas, sem recorte e sem modelos.
  - Nova seção "RUAH · Vitrine animada" (`sections/x-vitrine.liquid`) logo após a abertura. SEM animação de rolagem (o Augusto não gosta): troca de peça só por setas, miniaturas ou deslizar no celular, cor de fundo por peça, desfoque na troca, próxima peça apagada à direita, tamanhos, botão "Comprar agora" que abre a sacola, e miniaturas com setas.
  - Cards da coleção com botão de compra mais forte. Barra "Comprar" fixa agora também no computador.
  - 04/12: revisão com impeccable + UI-UX Pro Max + humanizer. Página do produto agora mostra cor, tamanho e "Comprar agora" logo abaixo do preço (aviso Founders e descrição foram para baixo do botão); botões mostram "Adicionando…"; barra Comprar fixa no computador; textos sem travessão e numeração; vitrine sem máscara radial.
  - Frases de marca com cara de IA mantidas para o Augusto decidir: "Não é sobre o que vestimos...", "Não somos merch...", "Mais que roupa", "Uma coleção que nasce do que não se vê...".
  - 04/12 (pedido do Augusto): Founders removido da loja toda (faixa do topo, menu, rodapé, barra do celular, popup, seção da home, página do produto e sacola), porque mostrava poucas vendas. Home sem repetição: saíram a grade "A coleção" (a vitrine virou a âncora #colecao), as miniaturas da abertura e a seção "Não somos merch".
  - 04/12: banners novos do Augusto (seção `x-banner`): abertura "We carry the spirit · Compre agora" (celular: versão vertical), levando à WE CARRY; "Essência que se veste" no lugar de "Quatro peças". Banner "Coleção Essential" descartado (nome errado).
  - 04/12: "Vestir é declarar" virou vídeo em loop (HyperFrames, 14 s, sem som): frase, 4 peças como "declarações" (preta em fundo bone, clara em fundo preto), fecho com o símbolo. Projetos em `ruah/entregas/loja_repaginada/video_vestir` (1920×1080) e `video_vestir_celular` (1080×1350); vídeos nos Arquivos da Shopify (`ruah_vestir_*_v2.mp4`).
  - 04/12 (tarde): Augusto não gostou dos vídeos → "Vestir é declarar" voltou para a foto (vídeos ainda nos Arquivos, apagar só com o ok dele). Topo virou slideshow (`x-slides`): Ruach preta (modelo), We Carry (banner), Invisível Move preta (modelo), Essência (só no computador); troca a cada 6 s, setas, pontos e deslize. Trocar as fotos de modelo quando ele mandar as novas com camiseta preta. Vitrine refeita (`x-vitrine`): fotos de costas próprias (`ruah_vitrine_*.jpg`) com o fundo exato de cada uma (sem caixa branca), Cormorant nos títulos e no preço, abas de texto, troca só por clique ou deslize.
  - 04/12 (noite): slideshow do topo reprovado → desativado; topo voltou ao banner We Carry. "Vestir é declarar" ganhou vídeo editorial novo (HyperFrames, 15,8 s, sem som, só fotos reais dos modelos: frente, costas e detalhe; nenhum mockup). Projetos em `ruah/entregas/loja_repaginada/video_editorial` (1920×1080) e `video_editorial_celular` (1080×1350); gerador em Python reproduzível (cenas: abre, p1–p4, fecha). Arquivos na Shopify: `ruah_editorial_desktop.mp4` e `ruah_editorial_celular.mp4`.
  - 04/12: celular — vitrine compacta (foto menor, nome e preço na mesma linha, botão Comprar agora na mesma tela da camiseta) e barra do topo deixou de ser fixa (só a barra de baixo fica fixa). Vitrine troca sozinha a cada 5 s (para quando o cliente toca, passa o mouse ou sai da tela) e ganhou flechas nas laterais da camiseta.
  - 07/12: novo topo "Desfile" (`x-desfile`), inspirado no Reels que o Augusto mandou: as 4 camisetas (recortes das mockups de costas, `ruah/src/recortes_mockup/`, BiRefNet) flutuam em leque e giram sozinhas a cada 3,5 s; a da frente muda o fundo (preta → bone, clara → preto), nome, preço e o botão Comprar agora. Clique, flechas, pontos e deslize. Banner We Carry ficou logo abaixo.
  - 07/12 (fim): banner We Carry (menino off-white) escondido no computador, a estampa estava ruim; no celular segue o banner da mulher (`hide_desktop` no x-banner). Tema 191794446616 PUBLICADO com o ok do Augusto. Pendentes: fotos novas com camiseta preta, apagar vídeos/banner antigos dos Arquivos (só com ok), aprovação de frases novas.
  - 07/12: no computador, o lugar do menino ficou com o banner "Essência que se veste" (modelo com off-white, `banner_essencia` reativado com `hide_mobile`). Publicado.
  - Falta: o Augusto aprovar a prévia e publicar ele mesmo.
- **Estampas vetorizadas das pretas (04/12):** em `ruah/marca/estampas/`. As frentes (símbolo e logo oficiais) estão boas. As costas (RUACH e INVISÍVEL MOVE) ficaram ruins e NÃO servem para impressão, porque vieram da foto da mockup. Para refazer: (1) arquivo original da gráfica ou do Kittl, ou (2) foto da Shopify (1600 × 2000) com Upscayl 4x, subida no Drive.
- **Shopify:** preencher o "Custo por item" (R$ 51,05) quando o Augusto autorizar.

## @augustosilva.p
- **Reel do sistema do espetáculo (Seduca):** v1 pronta (1min58), aguardando avaliação. Opção de versão de 60 s.
- **Reels de teste com poucas visualizações:** foi oferecida a reescrita dos ganchos e legendas.

## Clone do Augusto (ElevenLabs e HeyGen)
- **ElevenLabs (03/12):** clone instantâneo novo "Augusto · clone 12-2026" (voice_id `lAw44pWAN9E1HCi6ykLT`), feito com ~17 min de fala limpa do áudio do Drive (pasta do clone). Teste enviado ao Augusto junto com o clone antigo (`tdwZLTVcDpynbYPqbrhA`) para comparar. Aguardando escolha.
- O clone profissional antigo "Augusto" (`DV7irCMRuzzURnZoS2xW`, pregações) falhou 4 vezes na verificação; refazer só pelo app da ElevenLabs, com amostras de fala comum.
- **HeyGen:** sem chave nem acesso de rede. O avatar (gêmeo digital) é criado no app da HeyGen com vídeo próprio + vídeo de consentimento. Os vídeos do Drive são curtos ou editados com música.
- Brutos baixados em `/home/user/clone_brutos` (fora do git).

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

## Primor Studio — catálogo de atacado 2027 (10/12/2026)
- Augusto escolheu o **Modelo 1 (Ateliê)**: `primor/catalogo_atacado_2027/modelo1_atelie.html` → `PRIMOR_Catalogo_Atacado_2027.pdf` (render com Playwright, página 952×1270).
- Só a camiseta Oversized Suedine (50/50, 220 g). Primor só produz; arte e mockup cobrados à parte, só se pedirem.
- Bondade de Deus no atacado: 10–49 R$ 70,00 · 50–99 R$ 64,90 · 100–299 R$ 59,90 · 300+ R$ 54,90 (loja R$ 99,90). Outras estampas e cores: cotação.
- Não citar o fornecedor (Zimm) nem os preços de custo dele.
- Calculadora de DTF (web) adiada: ficar só no PDF por enquanto.

- 10/12: anúncio 9:16 "Natal na contramão" feito em `ruah/entregas/reels_dez/anuncio_natal/` (render fora do git) + textos em TEXTOS_ANUNCIO.md. Não subir antes do site estar em R$ 119,90. Shopify segue sem login nesta sessão.

## RUAH · Campanha de vendas "Natal na contramão" — ATIVA desde 10/12/2026
- Conta BM - 01 - RUAH. Campanha 120250439780360301, objetivo Vendas, orçamento R$ 30/dia (CBO); conjunto 120250439782900301 termina 20/12 23:59 (10 dias ≈ R$ 300).
- Conjunto: Brasil, 18–35 (sugestão; Advantage+ ligado), interesses do público salvo de streetwear, otimização visualizações da página de destino, pixel 1448082116875073.
- Anúncios: AN 01 vídeo 9:16 (120250439803810301), AN 02 carrossel 6 cards (120250439811910301), AN 03 estático 4:5 (120250439816470301). Botão Comprar agora → useruah.com.
- Criativos em ruah/entregas/reels_dez/anuncio_natal/estaticos/ (gerar_estaticos.py).
- PENDENTE: site ainda R$ 149,90 + frete grátis (Shopify desconectado). Ajustar preço para R$ 119,90 o quanto antes.
- Conferir entrega, CPM e cliques em 12/12; sem mudanças sem ok do Augusto.
- 12/12: parcial informada pelo Augusto: CTR 1,81%, R$ 0,25 por visualização da página, 0 carrinho e 0 checkout. Teste no site (celular): botão, tamanho e sacola funcionam. Suspeita de tráfego ruim (Audience Network/Facebook).
- 12/12 (ok do Augusto): conjunto renomeado "BR 18-35 · streetwear · só Instagram"; posicionamentos só Instagram (feed, stories, Reels, Explorar), só celular. Orçamento mantido em R$ 30/dia.
- Windsor: leituras bloqueadas (plano gratuito com 9 contas conectadas; limite de 1). Escrita funciona.
- A fazer pelo Augusto no Shopify: "Comparar com" R$ 149,90 nas 4 peças e faixa do topo de Natal. Reavaliar em 14/12: meta ≥ 1 carrinho a cada 30 visitas.
