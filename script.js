

// RELÓGIO
function atualizarHora(){
  let d = new Date();
  document.getElementById("hora").innerText = d.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  document.getElementById("data").innerText = d.toLocaleDateString('pt-BR', {weekday:'long', day:'2-digit', month:'long'});
}
setInterval(atualizarHora,1000);
atualizarHora();


// CLIMA DE MANAUS
async function carregarClima(){
  const apiKey = "47a6dfdfc0d5a23e6d498e136e95d7ab";

  try{
    const resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Manaus,BR&appid=${apiKey}&units=metric&lang=pt_br`);
    const dados = await resposta.json();

    document.getElementById("clima").innerText =
      `🌡️ ${Math.round(dados.main.temp)}°C - ${dados.weather[0].description}`;

  }catch{
    document.getElementById("clima").innerText = "⚠️ Clima indisponível";
  }
}
carregarClima();
setInterval(carregarClima,600000);


// SLIDES AUTOMÁTICOS
let slides = document.querySelectorAll('.slide');
let index = 0;

let tempos = [
  5000,
  5000,
  5000,
  5000,
  8000,
  6000
];

function rodarSlides(){
  let atual = slides[index];
  atual.classList.remove('ativo');

  index = (index + 1) % slides.length;

  let proximo = slides[index];
  proximo.classList.add('ativo');

  setTimeout(rodarSlides, tempos[index]);
}

setTimeout(rodarSlides, tempos[index]);


// AVISOS ROLANDO NO RODAPÉ
let categoriaIndex=0;

function carregarNoticias(){
  let categorias=["NATAL","SORTEIO","PROMOÇÃO","AGRADECIMENTO"];
  let cores=[ "natal","sorteio","promocao","agradecimento"];

  let avisos = "🎄 O MERCADINHO ARA DESEJA A TODOS OS CLIENTES E AMIGOS UM FELIZ NATAL, CHEIO DE PAZ, AMOR E ALEGRIA!  🎁 ATENÇÃO, CLIENTES! NOSSO GRANDE SORTEIO SERÁ REALIZADO NO DIA 24 DE DEZEMBRO. FIQUE ATENTO E BOA SORTE! 🛒 NO MERCADINHO ARA VOCÊ ENCONTRA QUALIDADE, ECONOMIA E VARIEDADE. VENHA FAZER SUAS COMPRAS COM A GENTE! ❤️ NOSSA GRATIDÃO PELA SUA PREFERÊNCIA! OBRIGADO POR FAZER PARTE DA FAMÍLIA MERCADINHO ARA. BOAS FESTAS! ";

  document.getElementById("noticias").innerText = avisos;

  let tag = document.getElementById("categoria");
  tag.innerText = categorias[categoriaIndex];
  tag.className = "tag " + cores[categoriaIndex];

  categoriaIndex = (categoriaIndex + 1) % categorias.length;
}

carregarNoticias();
setInterval(carregarNoticias,15000);

