const primeiros = ["Viktor", "Ramos", "Cão", "Dante", "Sombra", "Jonas", "Killa", "Binho", "Bruno", "Tião"];
const ultimos = ["Caveira", "Navalha", "Punho", "Maldito", "Tormenta", "Feroz", "Pesadelo", "Faca", "Silêncio", "Infernal"];
const apelidos = ['"O Açougueiro"', '"Osso Quebrado"', '"O Fantasma"', '"Lâmina Viva"', '"Punho de Ferro"'];
const avatares = ["🥊", "💀", "🔥", "⚔️", "👊"];
const metodos = [
  "por nocaute fulminante",
  "por estrangulamento",
  "por soco na garganta",
  "por cabeçada brutal",
  "por mata-leão",
  "por joelhada certeira",
  "por golpe proibido",
  "por cotovelada no 3º round"
];

function sortear(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

function gerarLuta() {
  const lutador1 = gerarLutador();
  const lutador2 = gerarLutador();

  mostrarLutador(1, lutador1);
  mostrarLutador(2, lutador2);

  calcularVencedor(lutador1, lutador2);
}

function gerarLutador() {
  return {
    nome: sortear(primeiros) + " " + sortear(ultimos),
    apelido: sortear(apelidos),
    avatar: sortear(avatares),
    forca: Math.floor(Math.random() * 60) + 40,
    agilidade: Math.floor(Math.random() * 60) + 40,
    resistencia: Math.floor(Math.random() * 60) + 40,
  };
}

function mostrarLutador(numero, lutador) {
  document.getElementById("name" + numero).textContent = lutador.nome;
  document.getElementById("nick" + numero).textContent = lutador.apelido;
  document.getElementById("avatar" + numero).textContent = lutador.avatar;

  document.getElementById("stats" + numero).innerHTML = `
    <li>Força: ${lutador.forca}</li>
    <li>Agilidade: ${lutador.agilidade}</li>
    <li>Resistência: ${lutador.resistencia}</li>
  `;
}

function calcularVencedor(l1, l2) {
  const total1 = l1.forca + l1.agilidade + l1.resistencia + Math.floor(Math.random() * 30);
  const total2 = l2.forca + l2.agilidade + l2.resistencia + Math.floor(Math.random() * 30);

  let resultado = "";
  const metodo = sortear(metodo);

  if (total1 > total2) {
    resultado = "🏆 " + l1.nome + " VENCE!";
  } else {
    resultado = "🏆 " + l2.nome + " VENCE!";
  }

  document.getElementById("resultado").textContent = resultado;
  console.log(`${resultado}`)
}