'use strict';
/* Obras de demonstração e imagens geradas */
function art(kind,h=210){
  const bg=`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},55%,24%)"/><stop offset="1" stop-color="hsl(${(h+40)%360},60%,12%)"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/>`;
  const c=(l,s=65)=>`hsl(${h},${s}%,${l}%)`;
  let b='';
  if(kind==='pintura') b=`<circle cx="430" cy="170" r="60" fill="hsl(40,90%,70%)" opacity=".95"/><path d="M0 380 Q150 270 300 360 T600 330V600H0z" fill="${c(34)}"/><path d="M0 450 Q200 360 380 440 T600 410V600H0z" fill="${c(24)}"/><path d="M0 520 Q250 450 600 520V600H0z" fill="${c(15)}"/><rect x="26" y="26" width="548" height="548" fill="none" stroke="hsl(40,50%,60%)" stroke-width="10"/>`;
  else if(kind==='escultura') b=`<ellipse cx="300" cy="540" rx="150" ry="22" fill="#000" opacity=".3"/><rect x="210" y="470" width="180" height="70" rx="6" fill="${c(55,20)}"/><path d="M300 90c-70 0-105 55-95 125 4 28 18 48 30 64 8 12 8 24 4 40-30 20-70 36-70 100h260c0-64-40-80-70-100-4-16-4-28 4-40 12-16 26-36 30-64 10-70-25-125-93-125z" fill="${c(80,15)}"/><path d="M300 90c-70 0-105 55-95 125" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="6"/>`;
  else if(kind==='objeto') b=`<circle cx="300" cy="300" r="210" fill="none" stroke="hsl(42,70%,62%)" stroke-width="14"/><circle cx="300" cy="300" r="165" fill="none" stroke="hsl(42,70%,62%)" stroke-width="4" stroke-dasharray="4 10"/><circle cx="300" cy="300" r="110" fill="none" stroke="hsl(42,70%,62%)" stroke-width="6"/><path d="M300 190L322 300 300 410 278 300z" fill="hsl(42,70%,62%)"/><path d="M190 300L300 278 410 300 300 322z" fill="hsl(42,70%,62%)" opacity=".7"/><circle cx="300" cy="90" r="30" fill="none" stroke="hsl(42,70%,62%)" stroke-width="10"/>`;
  else if(kind==='fotografia') b=`<rect x="70" y="110" width="460" height="380" fill="#EAF2FC"/><rect x="100" y="140" width="400" height="320" fill="hsl(${h},30%,35%)"/><path d="M100 400l110-120 90 90 70-60 130 110v40H100z" fill="hsl(${h},35%,18%)"/><circle cx="410" cy="220" r="34" fill="#EAF2FC" opacity=".85"/><rect x="100" y="140" width="400" height="320" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="3"/>`;
  else if(kind==='ceramica') b=`<ellipse cx="300" cy="545" rx="130" ry="18" fill="#000" opacity=".3"/><path d="M240 110h120l-10 60c70 40 100 110 90 190-10 90-80 170-140 170s-130-80-140-170c-10-80 20-150 90-190z" fill="hsl(18,55%,48%)"/><path d="M215 300q85 40 170 0M210 360q90 40 180 0" fill="none" stroke="hsl(200,60%,85%)" stroke-width="8"/><path d="M262 110h76" stroke="hsl(18,55%,30%)" stroke-width="12" stroke-linecap="round"/>`;
  else b=`<circle cx="300" cy="300" r="120" fill="${c(55)}"/>`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${bg}${b}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}

const DEMO = () => { const t=Date.now(); return [
 {id:'obra-demo01',nome:'Paisagem do Vale do Ave',autor:'Atelier de Artes (turma 12.º A)',data:'2019',categoria:'Pintura',
  foto:art('pintura',205),destaque:true,criado:t-1,
  descricao:'Pintura a óleo que retrata o vale ao final do dia, com colinas em camadas sucessivas e um sol baixo sobre o horizonte. A composição joga com o contraste entre os tons frios do primeiro plano e a luz quente do céu.',
  historia:'Foi realizada ao longo de um período letivo como projeto coletivo da turma. Curiosidade: cada aluno pintou uma das faixas de colinas, e só no fim as camadas foram unidas.',
  materiais:'Tinta a óleo sobre tela, moldura em madeira de pinho.',origem:'Escola – Atelier de Artes'},
 {id:'obra-demo02',nome:'Busto em Gesso',autor:'Autor desconhecido',data:'Início do séc. XX',categoria:'Escultura',
  foto:art('escultura',215),destaque:true,criado:t-2,
  descricao:'Busto de estudo em gesso, usado em aulas de desenho para treinar volume, luz e sombra. A superfície branca e mate revela com clareza as transições de luz.',
  historia:'Peças como esta eram o ponto de partida do ensino académico do desenho. Esta cópia faz parte do espólio da escola há várias gerações de alunos.',
  materiais:'Gesso, base em madeira.',origem:'Espólio antigo da escola'},
 {id:'obra-demo03',nome:'Astrolábio de Latão (réplica)',autor:'Oficina de Física e Química',data:'Réplica de 2015',categoria:'Instrumentos científicos',
  foto:art('objeto',38),destaque:true,criado:t-3,
  descricao:'Réplica de um astrolábio náutico, instrumento usado para medir a altura dos astros sobre o horizonte e determinar a latitude no mar.',
  historia:'O astrolábio foi essencial para os navegadores portugueses nos Descobrimentos. Esta réplica foi construída por alunos para explicar a navegação astronómica.',
  materiais:'Latão polido, corda de cânhamo.',origem:'Oficina da escola'},
 {id:'obra-demo04',nome:'Fotografia da Escola em 1965',autor:'Fotógrafo local (anónimo)',data:'1965',categoria:'Fotografia',
  foto:art('fotografia',195),destaque:false,criado:t-4,
  descricao:'Fotografia a preto e branco do edifício escolar e do pátio com alunos, tirada num dia de festa. Documenta o uniforme, o mobiliário e a arquitetura da época.',
  historia:'Doada por um antigo aluno, é um dos registos mais antigos da vida da escola. Curiosidade: ao fundo, ainda se vê a árvore que foi entretanto abatida.',
  materiais:'Impressão em prata-gelatina sobre papel.',origem:'Doação de antigo aluno'},
 {id:'obra-demo05',nome:'Prato de Cerâmica Decorativo',autor:'Oleiros da região do Minho',data:'Anos 70 do séc. XX',categoria:'Cerâmica',
  foto:art('ceramica',18),destaque:true,criado:t-5,
  descricao:'Peça de cerâmica vidrada com bandas decorativas azuis sobre fundo terroso, de uso tradicional doméstico e decorativo.',
  historia:'A olaria é uma das artes populares mais antigas do Norte do país. A decoração segue motivos transmitidos de geração em geração.',
  materiais:'Barro vermelho, vidrado e pigmentos minerais.',origem:'Norte de Portugal'},
 {id:'obra-demo06',nome:'Microscópio Óptico Antigo',autor:'Fabricante europeu (não identificado)',data:'c. 1930',categoria:'Instrumentos científicos',
  foto:art('objeto',160),destaque:false,criado:t-6,
  descricao:'Microscópio óptico de bancada com corpo metálico e três objetivas, utilizado em aulas de Biologia para observar células e tecidos.',
  historia:'Resistiu a décadas de uso no laboratório. Ainda funciona, e é por vezes usado em visitas ao museu para mostrar como se observava a vida em miniatura.',
  materiais:'Metal esmaltado, latão e vidro óptico.',origem:'Laboratório de Biologia da escola'}
];};
