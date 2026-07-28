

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
  let categorias=["PROMOÇÃO","HORÁRIO","CARDÁPIO","EVENTOS","DELIVERY"];
  let cores=["promocao","horario","cardapio","eventos","delivery"];

  let avisos = "✅ Acompanhamentos Arroz, Feijão, Farofa, Salada, Macarrão • 📲 Peça pelo disk entrega: (92) 99991-2802 • 🎉 Em breve música ao vivo • Sucos Naturais, Maracujá, cupuaçu, caja R$ 3,00 copo 10,00 litro • 🚀 Entrega rápida em toda Novo Remanso • Avenida Afonso Pacheco próximo ao campo • Esperamos por você! ";

  document.getElementById("noticias").innerText = avisos;

  let tag = document.getElementById("categoria");
  tag.innerText = categorias[categoriaIndex];
  tag.className = "tag " + cores[categoriaIndex];

  categoriaIndex = (categoriaIndex + 1) % categorias.length;
}

carregarNoticias();
setInterval(carregarNoticias,12000);

