// AGENDA DA SÉRIE: é só aqui que se muda data e escala. O site é público: só primeiros nomes.
// inicio: sábado da palavra 1. As outras seguem semana a semana, pulando os sábados de "especial", até a data de "ate" (última escala confirmada).
// Escala nova: acrescentar os sábados em "escala", os Arenões em "especial" e mudar "ate". datas: troca a data de uma palavra, como { 9: '2027-04-17' }.
const AGENDA = {
  inicio: '2027-01-02', ate: '2027-02-27', hora: '', datas: {},
  especial: { '2027-01-09': 'Arenão, com os bispos', '2027-02-06': 'Arenão de Carnaval, com os bispos' },
  // [palavra, gerência de palco, funções de culto, kids e estacionamento, cantina, projeção e transmissão]
  escala: {
    '2027-01-02': ['Santos (Pr. Evandro e Day)', 'Avante (Léo e Lud)', 'Giants', 'Revolução', 'PUD e Impacto', 'Santos'],
    '2027-01-16': ['Impacto (Miss. Talita)', 'Falcons (Pr. Augusto e Brenda)', 'Santos', 'Giants', 'Revolução', 'Impacto'],
    '2027-01-23': ['Revolução (Pr. Gabriele e Ana)', 'PUD (Pico e Raissa)', 'Falcons', 'Santos', 'SJNC', 'Revolução'],
    '2027-01-30': ['Giants (Pr. André e Luli)', 'SJNC (Pr. Rafael e Naty)', 'Avante', 'PUD e Impacto', 'Falcons', 'Giants'],
    '2027-02-13': ['PUD (Pico e Raissa)', 'Revolução (Pr. Gabriele e Ana)', 'SJNC', 'Falcons', 'Avante', 'PUD'],
    '2027-02-20': ['Falcons (Pr. Augusto e Brenda)', 'Avante', 'Revolução', 'SJNC', 'Giants', 'Falcons'],
    '2027-02-27': ['SJNC (Pr. Rafael e Naty)', 'Falcons (Pr. Augusto e Brenda)', 'PUD e Impacto', 'Avante', 'Santos', 'SJNC']
  }
};

// SÉRIES: a primeira com atual: true é a desta pasta. Série nova = cópia da pasta com outro dados.js (passo a passo no LEIA_PRIMEIRO.md).
// Com mais de uma na lista, o início mostra "Outras séries". guarda: nome do lugar onde o preparo fica salvo, diferente em cada série.
const SERIES = [{ nome: 'Uma Geração com Propósito', url: './', atual: true, guarda: 'arena-preparo-v1' }];
const SERIE = SERIES.find(s => s.atual);

// Vídeos grandes que ficam no Google Drive, para não gastar o limite da hospedagem: { arquivo: id no Drive }
const NUVEM = {};
