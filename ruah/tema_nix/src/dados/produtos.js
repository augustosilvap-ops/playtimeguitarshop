// O catálogo da loja, num lugar só. Quem lê: scripts/paginas.mjs (gera uma página estática por produto em
// produto/<slug>/index.html) e o JS das páginas de produto (cores, tamanhos, fotos, sacola).
// Fotos em public/img (WebP): look = a foto principal; det- = detalhe; costas- = de costas. As que não existem em
// public/img ficam de fora da página (o gerador confere).

export const COLECAO = 'Inverno 26';

export const GARANTIAS = {
  roupa: ['Frete grátis acima de R$ 500', 'Troca grátis em 30 dias', '2 anos de reparo em qualquer jaqueta'],
  acessorio: ['Frete grátis acima de R$ 500', 'Troca grátis em 30 dias', '1 ano de garantia contra defeito'],
};

const LETRAS = ['PP', 'P', 'M', 'G', 'GG'];

export const PRODUTOS = [
  {
    slug: 'serac', nome: 'Sérac', tipo: 'Jaqueta de pluma', grupo: 'roupa', tamanhos: LETRAS,
    desc: 'A jaqueta da linha: pluma de ganso 800 FP em gomos estreitos, capuz que cabe o capacete e gola que fecha por cima do queixo. Quatro cores, a mesma construção.',
    ficha: [['Enchimento', 'Pluma de ganso 800 FP'], ['Tecido', 'Ripstop 20D reciclado'], ['Conforto', 'Até −30 °C'], ['Peso', '1,4 kg (M)'], ['Lavagem', 'Máquina, ciclo delicado, sem amaciante']],
    cores: [
      { id: 'breu', nome: 'Breu', hex: '#121418', preco: 1890, fundo: '#dcdfe3', fotos: [['look', 'hero-breu', 'Look'], ['detalhe', 'det-serac-breu', 'Detalhe'], ['costas', 'costas-serac-breu', 'Costas']] },
      { id: 'gelo', nome: 'Gelo', hex: '#eef1f4', preco: 1890, fundo: '#8e9bb0', fotos: [['look', 'hero-gelo', 'Look'], ['detalhe', 'det-serac-geada', 'Detalhe'], ['costas', 'costas-serac-geada', 'Costas']] },
      { id: 'cromo', nome: 'Cromo', hex: '#a9b0bb', preco: 2290, fundo: '#3b4454', fotos: [['look', 'hero-cromo', 'Look'], ['detalhe', 'det-serac-cromo', 'Detalhe'], ['costas', 'costas-serac-cromo', 'Costas']] },
      { id: 'sinal', nome: 'Sinal', hex: '#ff5a1f', preco: 1990, fundo: '#23272e', fotos: [['look', 'hero-sinal', 'Look'], ['detalhe', 'det-serac-sinal', 'Detalhe'], ['costas', 'costas-serac-sinal', 'Costas']] },
    ],
  },
  {
    slug: 'firn', nome: 'Firn', tipo: 'Impermeável 3 camadas', grupo: 'roupa', tamanhos: LETRAS, selo: 'Novo',
    desc: 'A casca para tempo ruim: três camadas com costura selada, capuz rígido para capacete e zíperes de ventilação embaixo dos braços. Leve o bastante para ir na mochila.',
    ficha: [['Tecido', 'Membrana 3 camadas'], ['Coluna d\'água', '20.000 mm'], ['Respirabilidade', '20.000 g/m²/24 h'], ['Peso', '480 g (M)'], ['Lavagem', 'Máquina, fria, secar à sombra']],
    cores: [
      { id: 'aco', nome: 'Aço', hex: '#8e9bb0', preco: 2490, fundo: '#d9dde3', fotos: [['look', 'prod-firn', 'Look'], ['detalhe', 'det-firn', 'Detalhe'], ['costas', 'costas-firn', 'Costas']] },
    ],
  },
  {
    slug: 'nevasca', nome: 'Nevasca', tipo: 'Parka longa de pluma', grupo: 'roupa', tamanhos: LETRAS,
    desc: 'Parka até o joelho para acampamento e espera no frio: gomos largos, zíper de duas vias para andar sem abrir tudo e um capuz fundo com gola macia.',
    ficha: [['Enchimento', 'Pluma de ganso 750 FP'], ['Tecido', 'Nylon 30D fosco'], ['Conforto', 'Até −35 °C'], ['Comprimento', 'Até o joelho'], ['Lavagem', 'Máquina, ciclo delicado']],
    cores: [
      { id: 'grafite', nome: 'Grafite', hex: '#3b4454', preco: 2690, fundo: '#d9dde3', fotos: [['look', 'prod-nevasca', 'Look'], ['detalhe', 'det-nevasca', 'Detalhe'], ['costas', 'costas-nevasca', 'Costas']] },
    ],
  },
  {
    slug: 'cornija', nome: 'Cornija', tipo: 'Fleece de pelo alto', grupo: 'roupa', tamanhos: LETRAS, selo: 'Novo',
    desc: 'Camada do meio que esquenta sem pesar: pelo alto de 300 g, gola alta com zíper e bolso de peito em nylon. Vai por baixo da casca ou sozinha na cidade.',
    ficha: [['Tecido', 'Sherpa 300 g, poliéster reciclado'], ['Gola', 'Alta, com zíper'], ['Bolso', 'Peito, nylon'], ['Peso', '520 g (M)'], ['Lavagem', 'Máquina, fria, do avesso']],
    cores: [
      { id: 'osso', nome: 'Osso', hex: '#ece8df', preco: 690, fundo: '#d9dde3', fotos: [['look', 'prod-cornija', 'Look'], ['detalhe', 'det-cornija', 'Detalhe'], ['costas', 'costas-cornija', 'Costas']] },
    ],
  },
  {
    slug: 'crista', nome: 'Crista', tipo: 'Colete de pluma', grupo: 'roupa', tamanhos: LETRAS,
    desc: 'O núcleo quente sem as mangas: para subir rápido, quando os braços esquentam primeiro. Compacta dentro do próprio bolso.',
    ficha: [['Enchimento', 'Pluma de ganso 800 FP'], ['Tecido', 'Ripstop 15D'], ['Conforto', 'Até −10 °C (sozinho)'], ['Peso', '260 g (M)'], ['Lavagem', 'Máquina, ciclo delicado']],
    cores: [
      { id: 'breu', nome: 'Breu', hex: '#121418', preco: 990, fundo: '#d9dde3', fotos: [['look', 'prod-crista', 'Look'], ['detalhe', 'det-crista', 'Detalhe'], ['costas', 'costas-crista', 'Costas']] },
    ],
  },
  {
    slug: 'couloir', nome: 'Couloir', tipo: 'Calça impermeável', grupo: 'roupa', tamanhos: LETRAS,
    desc: 'Calça de neve com joelho reforçado, ventilação lateral com zíper e polaina que fecha por cima da bota. Branca para a foto, resistente para o resto.',
    ficha: [['Tecido', 'Membrana 2 camadas'], ['Coluna d\'água', '15.000 mm'], ['Joelho', 'Reforço em Cordura'], ['Polaina', 'Com elástico e gancho'], ['Lavagem', 'Máquina, fria']],
    cores: [
      { id: 'gelo', nome: 'Gelo', hex: '#eef1f4', preco: 1490, fundo: '#d9dde3', fotos: [['look', 'prod-couloir', 'Look'], ['detalhe', 'det-couloir', 'Detalhe'], ['costas', 'costas-couloir', 'Costas']] },
    ],
  },
  {
    slug: 'plato', nome: 'Platô', tipo: 'Macacão de neve', grupo: 'roupa', tamanhos: LETRAS, selo: 'Novo',
    desc: 'Macacão com isolamento para dias inteiros na neve: alças largas que não escorregam, bolso de peito e as costas altas que seguram o vento.',
    ficha: [['Isolamento', 'Sintético 100 g'], ['Tecido', 'Membrana 2 camadas'], ['Coluna d\'água', '15.000 mm'], ['Alças', 'Largas, reguláveis'], ['Lavagem', 'Máquina, fria']],
    cores: [
      { id: 'gelo', nome: 'Gelo', hex: '#eef1f4', preco: 1690, fundo: '#d9dde3', fotos: [['look', 'prod-plato', 'Look'], ['detalhe', 'det-plato', 'Detalhe'], ['costas', 'costas-plato', 'Costas']] },
    ],
  },
  {
    slug: 'zero', nome: 'Zero', tipo: 'Camada base de merino', grupo: 'roupa', tamanhos: LETRAS,
    desc: 'A primeira camada, colada no corpo: merino de 200 g que esquenta úmido e não guarda cheiro. Meio zíper e gola alta para regular a temperatura subindo.',
    ficha: [['Tecido', 'Merino 200 g'], ['Modelagem', 'Justa'], ['Gola', 'Alta, meio zíper'], ['Peso', '210 g (M)'], ['Lavagem', 'Máquina, fria, lã']],
    cores: [
      { id: 'grafite', nome: 'Grafite', hex: '#3d4148', preco: 390, fundo: '#d9dde3', fotos: [['look', 'prod-zero', 'Look'], ['detalhe', 'det-zero', 'Detalhe'], ['costas', 'costas-zero', 'Costas']] },
    ],
  },
  {
    slug: 'albedo', nome: 'Óculos Albedo', tipo: 'Lente única espelhada', grupo: 'acessorio', selo: 'Novo', opcoes: 'Lente', tamanhos: ['Fogo', 'Prata', 'Gelo'],
    desc: 'Lente única sem armação embaixo, para o campo de visão inteiro na descida. Pesa 22 g no rosto e não embaça com balaclava.',
    ficha: [['Lente', 'Policarbonato, UV400'], ['Peso', '22 g'], ['Armação', 'Nylon branco fosco'], ['Inclui', 'Estojo e flanela']],
    cores: [{ id: 'branco', nome: 'Branco', hex: '#f7f8fa', preco: 890, fundo: '#1d2127', fotos: [['look', 'acc-albedo', 'Frente'], ['detalhe', 'det-acc-albedo', 'Perfil']] }],
  },
  {
    slug: 'zenite', nome: 'Máscara Zênite', tipo: 'Máscara de neve esférica', grupo: 'acessorio', opcoes: 'Lente', tamanhos: ['Prata', 'Fogo'],
    desc: 'Lente esférica sem armação, ventilação dupla contra embaçamento e espuma em três camadas. Cabe por cima de óculos de grau pequenos.',
    ficha: [['Lente', 'Esférica, dupla, antiembaçante'], ['Proteção', 'UV400'], ['Tira', 'Elástica, silicone por dentro'], ['Inclui', 'Capa de microfibra']],
    cores: [{ id: 'preto', nome: 'Preto', hex: '#121418', preco: 1190, fundo: '#1d2127', fotos: [['look', 'acc-zenite', 'Frente'], ['detalhe', 'det-acc-zenite', 'Por dentro']] }],
  },
  {
    slug: 'halo', nome: 'Óculos Halo', tipo: 'Duas lentes espelhadas', grupo: 'acessorio', opcoes: 'Lente', tamanhos: ['Prata', 'Fumê'],
    desc: 'O óculos do dia a dia na montanha: duas lentes espelhadas, hastes que não escorregam com gorro e armação preta fosca.',
    ficha: [['Lente', 'Policarbonato, UV400'], ['Peso', '26 g'], ['Armação', 'Nylon preto fosco'], ['Inclui', 'Estojo rígido']],
    cores: [{ id: 'preto', nome: 'Preto', hex: '#121418', preco: 790, fundo: '#1d2127', fotos: [['look', 'acc-halo', 'Frente'], ['detalhe', 'det-acc-halo', 'Dobrado']] }],
  },
  {
    slug: 'sombra', nome: 'Balaclava Sombra', tipo: 'Merino canelado', grupo: 'acessorio', tamanhos: ['Único'],
    desc: 'Balaclava de merino canelado com uma abertura só para os olhos e o pescoço comprido, que entra por dentro da gola.',
    ficha: [['Tecido', 'Merino 260 g canelado'], ['Tamanho', 'Único'], ['Lavagem', 'Mão, fria']],
    cores: [{ id: 'preto', nome: 'Preto', hex: '#121418', preco: 190, fundo: '#1d2127', fotos: [['look', 'acc-sombra', 'Frente'], ['detalhe', 'det-acc-sombra', 'Costas']] }],
  },
  {
    slug: 'pico', nome: 'Luva Pico', tipo: 'Pluma e couro', grupo: 'acessorio', selo: 'Novo', opcoes: 'Tamanho', tamanhos: ['P', 'M', 'G'],
    desc: 'Luva tipo mitene com pluma, palma de couro para segurar bastão e piolet, e o cordão no pulso que não deixa ela voar.',
    ficha: [['Enchimento', 'Pluma 700 FP'], ['Palma', 'Couro de cabra'], ['Punho', 'Longo, com cordão'], ['Lavagem', 'Mão, fria']],
    cores: [{ id: 'gelo', nome: 'Azul-gelo', hex: '#b9cbe0', preco: 390, fundo: '#1d2127', fotos: [['look', 'acc-pico', 'Par'], ['detalhe', 'det-acc-pico', 'Palma']] }],
  },
  {
    slug: 'granizo', nome: 'Gorro Granizo', tipo: 'Lã canelada', grupo: 'acessorio', tamanhos: ['Único'],
    desc: 'Gorro de lã grossa canelada com barra dobrada. Cabe por baixo do capuz e por cima da balaclava.',
    ficha: [['Tecido', 'Lã merino e alpaca'], ['Tamanho', 'Único'], ['Lavagem', 'Mão, fria']],
    cores: [{ id: 'osso', nome: 'Osso', hex: '#ece8df', preco: 159, fundo: '#1d2127', fotos: [['look', 'acc-granizo', 'Frente'], ['detalhe', 'det-acc-granizo', 'De cima']] }],
  },
  {
    slug: 'bruma', nome: 'Gola Bruma', tipo: 'Merino escovado', grupo: 'acessorio', tamanhos: ['Único'],
    desc: 'Gola tubular de merino escovado por dentro: vira gorro, cobre o rosto no vento e some no bolso.',
    ficha: [['Tecido', 'Merino 200 g escovado'], ['Tamanho', 'Único'], ['Lavagem', 'Máquina, fria, lã']],
    cores: [{ id: 'cinza', nome: 'Cinza', hex: '#c9cfd6', preco: 129, fundo: '#1d2127', fotos: [['look', 'acc-bruma', 'De pé'], ['detalhe', 'det-acc-bruma', 'Dobrada']] }],
  },
  {
    slug: 'pala', nome: 'Boné Pala', tipo: 'Ripstop de aba reta', grupo: 'acessorio', tamanhos: ['Único'],
    desc: 'Boné técnico de ripstop com painel lateral perfurado e tira de ajuste atrás. Seca rápido e dobra sem marcar.',
    ficha: [['Tecido', 'Ripstop de nylon'], ['Ajuste', 'Tira com fivela'], ['Tamanho', 'Único']],
    cores: [{ id: 'preto', nome: 'Preto', hex: '#121418', preco: 229, fundo: '#1d2127', fotos: [['look', 'acc-pala', 'Frente'], ['detalhe', 'det-acc-pala', 'Costas']] }],
  },
];

export const precoDe = (p) => Math.min(...p.cores.map((c) => c.preco));
