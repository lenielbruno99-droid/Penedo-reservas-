"use strict";
/* ===== Para adicionar uma pousada nova, copie um bloco abaixo e troque os dados ===== */
const WHATSAPP = "5524992132158";
const POUSADAS = [
  {
    id:"pousada-centro", nome:"Pousada no Centro", tipo:"Pousada",
    local:"Perto da Casa do Chocolate, a poucos minutos do centrinho de Penedo",
    desc:"Conforto, lazer e tranquilidade para aproveitar Penedo, com piscina ao ar livre e café da manhã.",
    cat:"pousadas",
    comodidades:["Piscina ao ar livre","Café da manhã","Estacionamento grátis","Wi-Fi grátis","Cama box queen","Ar-condicionado split","TV LED","Frigobar","Banheiro privativo"],
    fotos:[{t:"Suíte Standard",u:"https://photos.app.goo.gl/wHHCmXxYJu86KxMs9"}],
    quartos:[{nome:"Suíte Standard",sub:"Cama box queen, ar split, TV e frigobar",fotos:"https://photos.app.goo.gl/wHHCmXxYJu86KxMs9"}],
    capa:"fotos/viking/fachada.jpg",
    galeria:["fachada","jardim","v4","v8","v2","v1","v5","v3","v7"].map(n=>`fotos/viking/${n}.jpg`),
    cena:0
  },
  {
    id:"pousada-alto-penedo", nome:"Pousada no Alto Penedo", tipo:"Pousada",
    local:"Estrada da Fazendinha, bem pertinho da Cachoeira de Deus",
    desc:"A pousada no sossego que você espera de Penedo, bem pertinho da Cachoeira de Deus. Todas as acomodações com café da manhã.",
    cat:"pousadas",
    comodidades:["Café da manhã incluso","Piscina com vista pra mata","Suítes com lareira","Varanda com vista","Chalés com hidromassagem","Frigobar e TV","Perto da cachoeira"],
    fotos:[{t:"A pousada",u:"https://photos.app.goo.gl/5Q3gVPF9bcWK3tf66"}],
    quartos:[
      {nome:"Suíte Standard sem lareira",sub:"Suítes 2, 3, 4 e 7 · com café da manhã",d1:299,d2:598,fotos:"https://photos.app.goo.gl/S4BKPfp3MPakRjEX8"},
      {nome:"Suíte Standard com lareira",sub:"Suítes 5 e 6 · com varanda · com café da manhã",d1:315,d2:630,fotos:"https://photos.app.goo.gl/CTPP7ZYCroVDd3Wa8"},
      {nome:"Chalé com hidro simples",sub:"Chalé com hidromassagem · com café da manhã",d1:345,d2:690,fotos:"https://photos.app.goo.gl/h57292L4drzNSyGq7"},
      {nome:"Chalé com hidro dupla",sub:"Chalé com hidromassagem dupla · com café da manhã",d1:386,d2:772,fotos:"https://photos.app.goo.gl/mhtYshpg9vpVaqLr5"},
      {nome:"Suíte Master 1",sub:"Suíte Master · com café da manhã",d1:330,d2:660,fotos:"https://photos.app.goo.gl/5EgUEL861QHsBU8B6"},
      {nome:"Suíte Master 8",sub:"Agora apenas com cama de casal · com café da manhã",d1:330,d2:660,fotos:"https://photos.app.goo.gl/pxuv6t7c1NqJNppFA"},
      {nome:"Suíte Master 9",sub:"Suíte Master · com café da manhã",d1:330,d2:660,fotos:"https://photos.app.goo.gl/x5UvXZNtswahxi2j8"}
    ],
    capa:"fotos/alto/a01.jpg",
    galeria:Array.from({length:27},(_,i)=>`fotos/alto/a${String(i+1).padStart(2,"0")}.jpg`),
    cena:1
  },
  {
    id:"pousada-linda-vista", nome:"Pousada com Linda Vista", tipo:"Pousada",
    local:"A menos de 2 km do centro de Penedo",
    desc:"Conforto, natureza e hospitalidade, com vista pra serra, café da manhã caseiro e muita área verde.",
    cat:"pousadas",
    comodidades:["Piscina","Café da manhã caseiro","Suítes com varanda","Área verde","Campinho","Estacionamento seguro","Ar-condicionado","Frigobar","TV"],
    fotos:[
      {t:"Área externa",u:"https://photos.app.goo.gl/5L3UUfwF2GDg1ggg9"},
      {t:"Piscina",u:"https://photos.app.goo.gl/JrE88KdUcWy83SVX8"},
      {t:"Recepção e café",u:"https://photos.app.goo.gl/n3Dbcb2xAjzj4QLE6"}
    ],
    quartos:[{nome:"Suítes",sub:"Ar-condicionado, frigobar e TV · casal com café",fotos:"https://photos.app.goo.gl/7QZzXJcT2NznAD1p8"}],
    capa:"fotos/aurora/r01.jpg",
    galeria:Array.from({length:28},(_,i)=>`fotos/aurora/r${String(i+1).padStart(2,"0")}.jpg`),
    cena:2
  },
  {
    id:"super-casa", nome:"Super Casa na Natureza", tipo:"Sítio · até 16 pessoas",
    local:"Penedo-RJ, um refúgio cercado de verde",
    desc:"Perfeita para quem busca conforto, paz e contato com a natureza. Ideal para famílias e grupos grandes.",
    cat:"sitios",
    comodidades:["6 quartos","Até 16 pessoas","Piscina","Espaço para fogueira","Sala de jogos com sinuca e totó","Churrasqueira","Fogão a lenha","Varandas"],
    fotos:[],
    quartos:[],
    capa:"fotos/casa16/c01.jpg",
    galeria:Array.from({length:32},(_,i)=>`fotos/casa16/c${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"sitio-cachoeira", nome:"Sítio pertinho da Cachoeira", tipo:"Sítio · 4 suítes", destaque:true, lado:[1,11], chamada:"Piscina, sauna e lareira a poucos passos da primeira cachoeira de Penedo. 4 suítes privativas e cozinha gourmet completa.",
    local:"A poucos metros da primeira cachoeira de Penedo",
    desc:"Um refúgio no meio do verde, a poucos passos da primeira cachoeira de Penedo. Dias de piscina, sauna e churrasco, noites em volta da lareira e redes na varanda para descansar ouvindo a natureza. São 4 suítes privativas e uma cozinha gourmet completa para reunir a família e os amigos.",
    cat:"sitios",
    comodidades:["4 suítes privativas","Piscina","Sauna","2 churrasqueiras","Cozinha gourmet equipada","Sala com TV e lareira","Varanda com redes","Roupa de cama e cobertores"],
    fotos:[],
    quartos:[],
    capa:"fotos/sol/s01.jpg",
    galeria:Array.from({length:41},(_,i)=>`fotos/sol/s${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"pousada-bosque", nome:"Pousada com Bosque e Área Kids", tipo:"Pousada",
    local:"Ao lado do Shopping do Esquilo e do Posto BR",
    desc:"Quartos confortáveis e café da manhã com opções caseiras. Tem piscina, sauna, área kids, bosque e redário.",
    cat:"pousadas",
    comodidades:["Piscina","Sauna","Café da manhã caseiro","Área kids","Bosque","Redário","Ar-condicionado","Ventilador de teto","Camas box","TV via satélite"],
    fotos:[],
    quartos:[],
    capa:"fotos/bosque/b01.jpg",
    galeria:Array.from({length:38},(_,i)=>`fotos/bosque/b${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-martinelli", nome:"Casa Martinelli", tipo:"Casa · até 8 pessoas",
    local:"Penedo-RJ, cercada de verde e sossego",
    desc:"Casa térrea e ampla, com ambientes integrados, arejados e muito bem iluminados. Tem um gramado enorme e é ideal para quem quer descansar com conforto e acessibilidade.",
    cat:"casas",
    comodidades:["3 quartos","Até 8 pessoas","2 banheiros e lavabo","Casa térrea","Amplo gramado","Cozinha","Wi-Fi e TV","Estacionamento grátis"],
    fotos:[],
    quartos:[],
    capa:"fotos/martinelli/m01.jpg",
    galeria:Array.from({length:25},(_,i)=>`fotos/martinelli/m${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"chale-piscina", nome:"Chalé com Piscina Privativa", tipo:"Chalé · até 8 pessoas",
    local:"Logo após a Pousada Bela Vista, a uns 15 minutos a pé da Praça Finlândia",
    desc:"Chalé cercado de verde, com piscina privativa e uma varanda gourmet com cozinha completa, churrasqueira e lareira. São 2 suítes, uma no térreo e outra no andar de cima, cada uma com 2 camas de casal.",
    cat:"casas",
    comodidades:["2 suítes","Até 8 pessoas","3 banheiros","Piscina privativa","Varanda gourmet","Cozinha completa","Churrasqueira","Lareira","Ar-condicionado em uma suíte","Estacionamento para 2 carros"],
    fotos:[],
    quartos:[],
    capa:"fotos/chale/h01.jpg",
    galeria:Array.from({length:42},(_,i)=>`fotos/chale/h${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"dois-chales-centro", nome:"Casa com Dois Chalés no Centro", tipo:"Casa · até 12 pessoas",
    local:"No centro de Penedo, pertinho de tudo",
    desc:"Conforto, espaço e lazer para reunir a família ou os amigos. São dois chalés no mesmo terreno, um com 2 quartos e outro com 1 quarto, com piscina, área gourmet com churrasqueira e sauna. Tudo em uma localização privilegiada.",
    cat:"casas",
    comodidades:["2 chalés","3 quartos","Até 12 pessoas","3 banheiros","Piscina","Área gourmet com churrasqueira","Sauna e ducha","Estacionamento"],
    fotos:[],
    quartos:[],
    capa:"fotos/dois/e01.jpg",
    galeria:Array.from({length:21},(_,i)=>`fotos/dois/e${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"refugio-sauna", nome:"Refúgio Rústico com Sauna", tipo:"Casa · até 6 pessoas",
    local:"Penedo-RJ, ar puro da montanha",
    desc:"Casa de dois andares em estilo rústico colonial, perfeita para casais ou famílias. Tem sauna, varanda com rede, cozinha externa com churrasqueira e fogão a lenha, e aceita pets. Os dois quartos ficam no andar de cima.",
    cat:"casas",
    comodidades:["2 quartos","Até 6 pessoas","2 banheiros","Sauna","Churrasqueira","Fogão a lenha","Varanda com rede","Aceita pets","Wi-Fi e TV com streaming","Máquina de lavar","Estacionamento grátis"],
    fotos:[],
    quartos:[],
    capa:"fotos/refugio/f01.jpg",
    galeria:Array.from({length:16},(_,i)=>`fotos/refugio/f${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-azul", nome:"Casa Azul com Piscina", tipo:"Casa · até 7 pessoas",
    local:"A uns 20 minutos a pé do centro de Penedo",
    desc:"Casa térrea e aconchegante com piscina privativa, varanda com rede e jardim cercado. Tem 2 quartos, sala, cozinha equipada e churrasqueira.",
    cat:"casas",
    comodidades:["2 quartos","Até 7 pessoas","Sala","Cozinha equipada","Churrasqueira","Piscina privativa","Varanda com rede","Jardim cercado"],
    fotos:[],
    quartos:[],
    capa:"fotos/azul/z03.jpg",
    galeria:Array.from({length:22},(_,i)=>`fotos/azul/z${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-centro-sauna", nome:"Casa com Piscina e Sauna no Centro", tipo:"Casa · até 10 pessoas",
    local:"No centro de Penedo",
    desc:"Casa ampla no centro de Penedo, com piscina, sauna, churrasqueira e lareira, num terreno gramado cheio de verde. São 3 quartos e 3 banheiros, com espaço para até 10 pessoas.",
    cat:"casas",
    comodidades:["3 quartos","3 banheiros","Até 10 pessoas","Piscina","Sauna","Churrasqueira","Lareira","No centro"],
    fotos:[],
    quartos:[],
    capa:"fotos/centro10/t02.jpg",
    galeria:Array.from({length:32},(_,i)=>`fotos/centro10/t${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-vista-serra", nome:"Casa com Vista para a Serra", tipo:"Casa · até 8 pessoas",
    local:"Bairro tranquilo, a 5 minutos do Centrinho e a 7 minutos da primeira cachoeira",
    desc:"Casa aconchegante com uma das vistas mais bonitas da Serra da Mantiqueira. Toda no térreo, sem escadas, com sala de dois ambientes, cozinha americana e área gourmet com churrasqueira e ducha. Aceita pets.",
    cat:"casas",
    comodidades:["3 quartos", "Até 8 pessoas", "2 banheiros", "Vista para as montanhas", "Área gourmet com churrasqueira", "Ducha", "Ar-condicionado", "Wi-Fi e TV", "Aceita pets", "Garagem", "Sem escadas"],
    fotos:[],
    quartos:[],
    capa:"fotos/vista/v01.jpg",
    galeria:Array.from({length:26},(_,i)=>`fotos/vista/v${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-piscina-4-quartos", nome:"Casa com Piscina e 4 Quartos", tipo:"Casa · até 7 pessoas",
    local:"Penedo-RJ",
    desc:"Conforto, lazer e espaço para toda a família. Piscina privativa e espaço gourmet completo para churrascos ao ar livre. São 4 quartos com ventilador, duas salas e duas cozinhas, uma em cada andar. Roupa de cama e toalhas inclusas.",
    cat:"casas",
    comodidades:["4 quartos", "Até 7 pessoas", "2 banheiros", "Piscina privativa", "Espaço gourmet", "2 cozinhas", "2 salas", "Lavanderia", "Wi-Fi", "Garagem para 2 carros", "Roupa de cama e toalhas"],
    fotos:[],
    quartos:[],
    capa:"fotos/casa4/w01.jpg",
    galeria:Array.from({length:21},(_,i)=>`fotos/casa4/w${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"chale-lareira-cachoeira", nome:"Chalé com Lareira perto da Cachoeira", tipo:"Chalé · até 10 pessoas",
    local:"A menos de 500 m da Cachoeira Três Bacias e a 15 minutos do centro",
    desc:"Chalé aconchegante e calmo no meio da mata, perfeito para descansar com a família. Tem lareira na sala para os dias de frio, Wi-Fi na casa toda e um quintal enorme para guardar o carro.",
    cat:"casas",
    comodidades:["3 quartos", "Até 10 pessoas", "3 banheiros e lavabo", "Lareira", "Vista para a mata", "Wi-Fi", "Estacionamento no quintal", "Perto da cachoeira"],
    fotos:[],
    quartos:[],
    capa:"fotos/chalelareira/l01.jpg",
    galeria:Array.from({length:15},(_,i)=>`fotos/chalelareira/l${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"canto-da-montanha", nome:"Canto da Montanha", tipo:"Casa · até 8 pessoas",
    local:"A 2 km do centro, uns 10 minutos a pé da Praça Finlândia",
    desc:"Chalé encantador com piscina e churrasqueira privativas, pra aproveitar Penedo com a família e os amigos.",
    cat:"casas",
    comodidades:["2 quartos","5 camas","Até 8 pessoas","Piscina privativa","Churrasqueira","Quintal com gramado e rede","Vista para as montanhas","Ar-condicionado nos quartos","Cozinha","Wi-Fi","Estacionamento","Aceita pet"],
    fotos:[],
    quartos:[],
    capa:"fotos/canto/k01.jpg",
    galeria:Array.from({length:22},(_,i)=>`fotos/canto/k${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"casa-rosa", nome:"Casa Rosa", tipo:"Casa · até 8 pessoas",
    local:"A 2 km do centrinho de Penedo, cerca de 5 minutos de carro",
    desc:"Um cantinho especial em Penedo pra descansar, curtir bons momentos e se sentir em casa. Casa e área externa exclusivas pra você e seu grupo.",
    cat:"casas",
    comodidades:["2 quartos","2 banheiros","Até 8 pessoas","Piscina com cascata","Quintal com churrasqueira","Cozinha equipada","Ar-condicionado nos dois quartos","Wi-Fi e TV Smart","Roupa de cama para locação","Vaga para 2 carros"],
    fotos:[],
    quartos:[],
    capa:"fotos/rosa/s01.jpg",
    galeria:Array.from({length:23},(_,i)=>`fotos/rosa/s${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"suites-com-piscina", nome:"Suítes com Piscina perto do Centrinho", tipo:"Pousada · 7 suítes",
    local:"A aproximadamente 1,5 km do centro de Penedo",
    desc:"Seu descanso em Penedo começa aqui: suítes aconchegantes e bem cuidadas, com piscina, muito verde e vista pra serra, pertinho do centrinho.",
    cat:"pousadas",
    comodidades:["7 suítes","Área de piscina","Roupa de cama, toalhas e cobertas inclusas","Um mimo pela manhã","Vista para a serra","Wi-Fi","Ar-condicionado","Estacionamento"],
    fotos:[],
    quartos:[],
    capa:"fotos/suites/u01.jpg",
    galeria:Array.from({length:22},(_,i)=>`fotos/suites/u${String(i+1).padStart(2,"0")}.jpg`),
    cena:2
  },
  {
    id:"apartamento-01", nome:"Apartamento 01 · Centro de Penedo", tipo:"Apartamento · até 6 pessoas",
    local:"Em frente à Igreja Católica, a 200 m do centro e a 150 m da Fábrica de Chocolate",
    desc:"Apartamento em dois andares, com sala ampla, cozinha completa e varanda com vista para a igreja. Fica num condomínio com piscina, ao lado de mercados, padarias, farmácias e restaurantes. Dá pra fazer tudo a pé.",
    cat:"apartamentos",
    comodidades:["Até 6 pessoas","Sala, 2 quartos e banheiro","Cozinha equipada","Varanda","Piscina de uso comum","Roupa de cama e toalhas inclusas"],
    fotos:[],
    quartos:[],
    capa:"fotos/apto01/a01.jpg",
    galeria:Array.from({length:10},(_,i)=>`fotos/apto01/a${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"apartamento-05", nome:"Apartamento 05 · Centro de Penedo", tipo:"Apartamento · até 6 pessoas",
    local:"Em frente à Igreja Católica, a 200 m do centro e a 150 m da Fábrica de Chocolate",
    desc:"Apartamento em dois andares, com sala ampla, cozinha completa e quartos com ventilador de teto. Tem varanda com vista para a piscina e quintal com área coberta. Fica ao lado de mercados, padarias, farmácias e restaurantes.",
    cat:"apartamentos",
    comodidades:["Até 6 pessoas","Sala e cozinha completa","Quartos com ventilador de teto","Banheiro com box","Varanda com vista da piscina","Quintal com área coberta","Roupa de cama e toalhas inclusas"],
    fotos:[],
    quartos:[],
    capa:"fotos/apto05/b01.jpg",
    galeria:Array.from({length:16},(_,i)=>`fotos/apto05/b${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  },
  {
    id:"suites-vista-serra", nome:"Suítes com Vista para a Serra", tipo:"Suíte · até 2 pessoas",
    local:"Bairro tranquilo, a 5 minutos do Centrinho e a 7 minutos da primeira cachoeira",
    desc:"Suítes com privacidade, silêncio e uma vista linda da natureza. Cada uma tem duas camas de solteiro que viram uma cama queen, ar-condicionado, TV, frigobar, micro-ondas, banheiro privativo e varanda com rede. Área gourmet com ducha para os hóspedes. Não inclui café da manhã.",
    cat:"apartamentos",
    comodidades:["Até 2 pessoas", "Cama queen ou 2 de solteiro", "Banheiro privativo", "Ar-condicionado", "TV", "Frigobar e micro-ondas", "Varanda com rede", "Área gourmet com ducha", "Sem café da manhã"],
    fotos:[],
    quartos:[],
    capa:"fotos/suitesvista/q01.jpg",
    galeria:Array.from({length:16},(_,i)=>`fotos/suitesvista/q${String(i+1).padStart(2,"0")}.jpg`),
    cena:0
  }
];
const CATEGORIAS = [
  {id:"pousadas",nome:"Pousadas",um:"pousada",icone:'<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>'},
  {id:"casas",nome:"Casas",um:"casa",icone:'<path d="M3 11l9-7 9 7M5 9.5V21h14V9.5M10 21v-5h4v5"/>'},
  {id:"sitios",nome:"Sítios",um:"sítio",icone:'<path d="M2 21h20M7 21V11l-4 2M7 11l5-4 5 4v10M17 13l4 2M12 3v4M10 16h4v5h-4z"/>'},
  {id:"apartamentos",nome:"Apartamentos",um:"apartamento",icone:'<path d="M5 21V3h14v18M3 21h18M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3"/>'}
];

/* ===== daqui pra baixo não precisa mexer ===== */
function waLink(pousada, quarto){
  let msg = "Olá, Jussara! Vi o site do Penedo Reservas";
  if(pousada) msg += ` e tenho interesse na ${pousada}` + (quarto?` (${quarto})`:"") + ".";
  else msg += " e quero ajuda para encontrar uma hospedagem em Penedo.";
  msg += "\nPode me passar valores e disponibilidade?";
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
const esc = s => String(s).replace(/[&<>"'`]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"}[c]));
const urlSegura = u => { const t=String(u||""); if(!/^(https:\/\/|fotos\/)[^\s"'<>()\\]*$/.test(t)) return ""; return t.startsWith("fotos/") ? "/"+t : t; };
const SITE = "https://www.penedoreservasturismo.com.br";
let SOLO = (document.body.dataset.solo||"");
if(!POUSADAS.some(p=>p.id===SOLO)) SOLO="";
const CENAS = [
  `<path d="M0 220 V140 L70 95 L130 130 L210 70 L300 125 L400 85 L400 220 Z" fill="var(--m1)"/><path d="M0 220 V170 L90 140 L180 165 L260 130 L400 160 V220 Z" fill="var(--m2)"/><rect x="250" y="150" width="70" height="38" fill="#c9a27a"/><path d="M244 152 L285 122 L326 152 Z" fill="#7a4a2a"/><rect x="278" y="166" width="14" height="22" fill="#3b2a1e"/><path d="M0 220 V195 L400 188 V220 Z" fill="var(--m3)"/>`,
  `<path d="M0 220 V120 L90 60 L160 105 L240 40 L330 100 L400 70 V220 Z" fill="var(--m1)"/><path d="M0 220 V160 L120 125 L220 150 L320 118 L400 140 V220 Z" fill="var(--m2)"/><g fill="var(--m3)"><rect x="58" y="120" width="3" height="60"/><path d="M59.5 95 l-14 11 h28Z M59.5 105 l-17 12 h34Z M59.5 116 l-20 13 h40Z"/><rect x="338" y="118" width="3" height="60"/><path d="M339.5 92 l-14 11 h28Z M339.5 102 l-17 12 h34Z M339.5 113 l-20 13 h40Z"/></g><path d="M0 220 V190 L400 182 V220 Z" fill="var(--m3)"/>`,
  `<circle cx="300" cy="70" r="26" fill="#f6d79a" opacity=".9"/><path d="M0 220 V130 L100 85 L190 120 L280 75 L400 115 V220 Z" fill="var(--m1)"/><path d="M0 220 V165 L140 140 L260 160 L400 135 V220 Z" fill="var(--m2)"/><rect x="90" y="182" width="120" height="16" rx="8" fill="#7fc3d6"/><path d="M0 220 V200 L400 196 V220 Z" fill="var(--m3)"/>`
];
let cat="";
function render(){
  const list=document.getElementById("list");
  if(!SOLO&&!cat){document.getElementById("cat-title").textContent="";list.innerHTML="";atualizarLinks();return;}
  const c=CATEGORIAS.find(x=>x.id===cat);
  const itens=SOLO?POUSADAS.filter(p=>p.id===SOLO):POUSADAS.filter(p=>p.cat===cat).sort((a,b)=>(b.destaque?1:0)-(a.destaque?1:0));
  document.getElementById("cat-title").textContent=SOLO?itens[0].nome:`${c.nome} em Penedo`;
  document.querySelectorAll(".cat").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===cat));
  if(!itens.length){list.innerHTML=`<div class="empty-cat"><b>Em breve, ${c.nome.toLowerCase()} aqui no site.</b><p>Já tenho opções de ${c.nome.toLowerCase()} em Penedo. Me chama no WhatsApp que eu te mando as fotos e os valores.</p><a class="btn btn-wa" data-wa-cat="${c.nome.toLowerCase()}" href="#" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Quero ver ${c.nome.toLowerCase()}</a></div>`;atualizarLinks();return;}
  list.innerHTML=itens.map(p=>{
    const lx=(p.lado||[1,2]);const lado=(p.destaque&&p.galeria&&p.galeria.length>2)?`<span class="side" aria-hidden="true"><i style="background-image:url('${esc(urlSegura(p.galeria[lx[0]]))}')"></i><i style="background-image:url('${esc(urlSegura(p.galeria[lx[1]]))}')"></i></span>`:"";
    return `<article class="card${p.destaque?" destaque":""}">
      <div class="cover${p.capa?" photo":""}">${p.capa?`<span class="bg" aria-hidden="true" style="background-image:url('${esc(urlSegura(p.capa))}')"></span>`:""}${lado}${p.destaque?`<span class="selo">★ Destaque do mês</span>`:""}
        ${p.capa?"":`<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${CENAS[p.cena%CENAS.length]}</svg>`}
        <span class="logo mark" aria-hidden="true"></span>
        <span class="tag">${esc(p.tipo)}</span>
        ${p.galeria?`<button class="gal" type="button" data-g="${esc(p.id)}" data-i="0"><svg><use href="#i-cam"/></svg>Ver as ${p.galeria.length} fotos</button>`:""}
        ${p.galeria?"":`<div class="albums">${p.fotos.map(f=>`<a href="${esc(urlSegura(f.u))}" target="_blank" rel="noopener noreferrer"><svg><use href="#i-cam"/></svg>${esc(f.t)}</a>`).join("")}</div>`}
      </div>
      <div class="body">
        <h3>${esc(p.nome)}</h3>
        <div class="loc"><svg><use href="#i-pin"/></svg><span>${esc(p.local)}</span></div>
        <p class="desc">${esc(p.desc)}</p>
        ${p.galeria?`<div class="thumbs">${p.galeria.map((u,i)=>`<button type="button" data-g="${esc(p.id)}" data-i="${i}" aria-label="Foto ${i+1}"><img src="${esc(urlSegura(u))}" alt="" loading="lazy"></button>`).join("")}</div>`:""}
        <ul class="amen">${p.comodidades.map(c=>`<li>${esc(c)}</li>`).join("")}</ul>
        <div class="actions"><a class="btn btn-wa" data-p="${esc(p.nome)}"${p.destaque?' data-dest="1"':""} href="#" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Consultar valores e disponibilidade</a><button class="share" type="button" data-share="${esc(p.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>Compartilhar</span></button></div>
      </div>
    </article>`;
  }).join("") + (SOLO?`<div class="solo-more"><a href="/#${esc(c.id)}">Ver ${["sitios","apartamentos"].includes(c.id)?"todos os":"todas as"} ${esc(c.nome.toLowerCase())}</a></div>`:"");
  atualizarLinks();
}
let lbFotos=[],lbI=0;
function lbShow(){const d=document.getElementById("lb");d.querySelector("img").src=urlSegura(lbFotos[lbI]);d.querySelector(".ct").textContent=`${lbI+1} de ${lbFotos.length}`;}
document.addEventListener("click",e=>{
  const ab=e.target.closest("[data-abre]");
  if(ab){e.preventDefault();const p=document.getElementById(ab.dataset.abre);if(!p)return;const abrir=p.hidden;document.querySelectorAll(".tur-painel").forEach(x=>{if(x!==p)x.hidden=true;});document.querySelectorAll("[data-abre]").forEach(x=>x.setAttribute("aria-expanded","false"));p.hidden=!abrir;ab.setAttribute("aria-expanded",String(abrir));if(abrir)p.scrollIntoView({behavior:"smooth",block:"start"});return;}
  const fe=e.target.closest("[data-fecha]");
  if(fe){const p=document.getElementById(fe.dataset.fecha);if(p){p.hidden=true;const c=document.querySelector(`[data-abre="${fe.dataset.fecha}"]`);if(c){c.setAttribute("aria-expanded","false");c.scrollIntoView({behavior:"smooth",block:"center"});}}return;}
  const sd=e.target.closest("[data-share-dica]");
  if(sd){const D={"tur-info":["informacoes","Conheça Penedo – RJ"],"tur-passeios":["passeios","Passeios e atrações em Penedo"],"tur-dicas":["roteiros","Dicas e roteiros para Penedo"]}[sd.dataset.shareDica];if(D)compartilharLink(sd,`${SITE}/d/${D[0]}`,D[1]);return;}
  const sh=e.target.closest("[data-share]");
  if(sh){compartilhar(sh);return;}
  const b=e.target.closest("[data-g]");
  if(b){const p=POUSADAS.find(x=>x.id===b.dataset.g);if(!p||!p.galeria)return;lbFotos=p.galeria;lbI=+b.dataset.i;lbShow();document.getElementById("lb").showModal();return;}
  const d=document.getElementById("lb"); if(!d.open) return;
  if(e.target.closest(".x")||e.target===d||e.target.classList.contains("in")) d.close();
  else if(e.target.closest(".pv")){lbI=(lbI-1+lbFotos.length)%lbFotos.length;lbShow();}
  else if(e.target.closest(".nx")){lbI=(lbI+1)%lbFotos.length;lbShow();}
});
document.addEventListener("keydown",e=>{const d=document.getElementById("lb");if(!d.open)return;if(e.key==="ArrowLeft")d.querySelector(".pv").click();if(e.key==="ArrowRight")d.querySelector(".nx").click();});
let tx=null;
document.addEventListener("touchstart",e=>{if(document.getElementById("lb").open)tx=e.touches[0].clientX;},{passive:true});
document.addEventListener("touchend",e=>{const d=document.getElementById("lb");if(!d.open||tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>40)d.querySelector(dx<0?".nx":".pv").click();});
function atualizarLinks(){
  document.querySelectorAll("[data-wa='geral']").forEach(a=>a.href=waLink());
  document.querySelectorAll("[data-p]").forEach(a=>a.href=a.dataset.dest?`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Jussara! Vi o destaque do mês no site do Penedo Reservas e quero saber das datas do ${a.dataset.p}.`)}`:waLink(a.dataset.p,a.dataset.q));
  document.querySelectorAll("[data-wa-msg]").forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Jussara! Vi o site do Penedo Reservas Turismo e ${a.dataset.waMsg}.`)}`);
  document.querySelectorAll("[data-wa-cat]").forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Jussara! Vi o site do Penedo Reservas Turismo e quero ver as opções de ${a.dataset.waCat} em Penedo. Pode me mandar?`)}`);
}
async function compartilharLink(btn,url,titulo){
  const lbl=btn.querySelector("span");
  try{
    if(navigator.share){await navigator.share({title:titulo,text:titulo,url});return;}
    await navigator.clipboard.writeText(url);
    btn.classList.add("ok");lbl.textContent="Link copiado!";
    setTimeout(()=>{btn.classList.remove("ok");lbl.textContent="Compartilhar";},2200);
  }catch(_){ if(!navigator.share){window.prompt("Copie o link:",url);} }
}
async function compartilhar(btn){
  const p=POUSADAS.find(x=>x.id===btn.dataset.share); if(!p) return;
  const url=`${SITE}/h/${p.id}`;
  const lbl=btn.querySelector("span");
  try{
    if(navigator.share){await navigator.share({title:p.nome,text:`${p.nome} em Penedo`,url});return;}
    await navigator.clipboard.writeText(url);
    btn.classList.add("ok");lbl.textContent="Link copiado!";
    setTimeout(()=>{btn.classList.remove("ok");lbl.textContent="Compartilhar";},2200);
  }catch(_){
    if(!navigator.share){window.prompt("Copie o link:",url);}
  }
}
function desenharDestaque(){
  const box=document.getElementById("destaque"); if(!box) return;
  const p=POUSADAS.find(x=>x.destaque);
  if(!p||SOLO){box.innerHTML="";return;}
  box.innerHTML=`<a class="dest-box" href="/h/${esc(p.id)}"><span class="bg" aria-hidden="true" style="background-image:url('${esc(urlSegura(p.capa))}')"></span><div class="in"><span class="selo">★ Destaque do mês</span><h3>${esc(p.nome)}</h3><p>${esc(p.chamada||p.local)}</p><span class="go">Ver fotos e detalhes →</span></div></a>`;
}
function desenharCats(){
  document.getElementById("cats").innerHTML=CATEGORIAS.map(c=>{
    const n=POUSADAS.filter(p=>p.cat===c.id).length;
    return `<button class="cat" type="button" data-c="${c.id}" aria-pressed="${c.id===cat}"><svg viewBox="0 0 24 24" aria-hidden="true">${c.icone}</svg><b>${c.nome}</b><small>${n?`${n} ${n>1?"opções":"opção"}`:"Fale comigo"}</small></button>`;
  }).join("");
}
if(document.getElementById("cats")){
document.getElementById("cats").addEventListener("click",e=>{
  const b=e.target.closest(".cat"); if(!b) return;
  const novo=b.dataset.c;
  if(SOLO){SOLO="";desenharDestaque();try{history.replaceState(null,"","/");}catch(_){}cat=novo;}
  else cat=(cat===novo)?"":novo;
  desenharCats();
  render();
  if(cat){const t=document.getElementById("cat-title");if(t)t.scrollIntoView({behavior:"smooth",block:"start"});}
});
if(SOLO) cat=POUSADAS.find(p=>p.id===SOLO).cat;
desenharDestaque();
desenharCats();
render();
if(SOLO){const sec=document.getElementById("cat-title");if(sec)requestAnimationFrame(()=>sec.scrollIntoView());}
} else { atualizarLinks(); }
(()=>{const id=document.body.dataset.dica||({"#informacoes":"tur-info","#passeios":"tur-passeios","#roteiros":"tur-dicas"})[location.hash];if(!id)return;const p=document.getElementById(id),c=document.querySelector(`[data-abre="${id}"]`);if(!p)return;p.hidden=false;if(c)c.setAttribute("aria-expanded","true");requestAnimationFrame(()=>p.scrollIntoView({block:"start"}));})();
/* endereço sempre limpo: o link copiado abre o site do começo */
try{if(location.hash&&!document.body.dataset.dica)history.replaceState(null,"",location.pathname);}catch(_){}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.dataset.abre)return;setTimeout(()=>{try{history.replaceState(null,"",location.pathname);}catch(_){}},0);});
