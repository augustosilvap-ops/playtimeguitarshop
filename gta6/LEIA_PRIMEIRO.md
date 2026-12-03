# Caos Insano BR — notas de trabalho

> Movido do CLAUDE.md em 03/12/2026 (texto original, sem cortes). O CLAUDE.md agora é só um índice; leia este arquivo antes de qualquer tarefa deste projeto.

## Caos Insano BR (pasta `gta6/`)
- Sistema de 6 agentes em `gta6/agentes/` (README): 1 tendências (Claude, `a1_tendencias.md`) → `fila/<data>/pautas.json` → `python3 pipeline.py <data>` (roteiro, voz Lucas, editor com `catalogo_takes.json`, capa v3, enviador). Saída `gta6/entregas/auto/<data>/` + zip; pacotes IG em `gta6/publicacao/<data>/`.
- Instagram @caosinsano.br (17841475082570188) publicado pelo Claude via Windsor com send_later. YouTube/TikTok: GitHub Actions `.github/workflows/caos_publicar.yml` + `gta6/publicar/yt_tt.py` (secrets YT_*/TT_* no GitHub; estado na branch `caos-status`; YouTube privado e TikTok rascunho até auditoria). Passo a passo: `gta6/publicar/COMO_CONFIGURAR.md`.
- IDENTIDADE OFICIAL (23/11, feita pelo Augusto): `gta6/marca/oficial/` (logo circular neon + capa do YouTube): "CAOS" bloco branco com contorno preto + "INSANO" pincel rosa-choque + traço ciano. Capas no mesmo estilo: `gta6/src/thumb_v5/thumb_v6.html` (artes oficiais da Rockstar de fundo, logo oficial GTA VI `gta6/marca/GTA_VI_logo_oficial.png`, fontes AR + Knewave).
- Gameplay de terceiros só com autorização registrada em `gta6/agentes/autorizados.json` (crédito na tela). YouTube bloqueia download daqui (pede login) — clipes autorizados entram pelo Drive.


## Atualizações
- 26–28/11: os 10 cortes do Paulinho o LOKO foram publicados no IG e enviados ao YouTube (privados, com capa).
  - Editor: `gta6/src/cortes/corte.py`.
  - Status: `gta6/publicacao/*`.
- Timeout de 60 s no Windsor costuma publicar mesmo assim. Nunca reenviar; conferir por get_data (os dados atrasam de 1 a 4 h).
