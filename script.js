const usuario = 'Bruce Wayne';
const depositos = [100, 200, 200, 400];
const saques = [200, 200, 100];

let saldo = 0;

for (let i = 0; i < depositos.length; i++) {
  saldo += depositos[i];
}

for (let i = 0; i < saques.length; i++) {
  saldo -= saques[i];
}

const moedas = ["real", "dolar", "euro"];

for (let i = 0; i < moedas.length; i++) {
  let moedaAtual = moedas[i];

  if (moedaAtual === "real") {
    console.log("Usuário " + usuario + " tem R$ " + saldo + " na sua conta.");
  } else if (moedaAtual === "dolar") {
    console.log("Usuário " + usuario + " tem $ " + (saldo / 6) + " na sua conta.");
  } else if (moedaAtual === "euro") {
    console.log("Usuário " + usuario + " tem $ " + (saldo / 7) + " na sua conta.");
  }
}
