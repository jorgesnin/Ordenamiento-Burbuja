alert("Ingrese 3 números.");

const lista = [];

for (let i = 0; i < 3; i++) {
  const num = parseFloat(prompt(`Ingrese número ${i + 1}:`));
  lista.push(num);
}

let huboIntercambio;

do {
  huboIntercambio = false;

  for (let i = 1; i < lista.length; i++) {
    if (lista[i - 1] > lista[i]) {
      const temp = lista[i - 1];
      lista[i - 1] = lista[i];
      lista[i] = temp;
      huboIntercambio = true;
    }
  }

} while (huboIntercambio);

if (lista[0] === lista[lista.length - 1]) {
  console.log("Los 3 números son iguales");
} else {
  console.log(`Menor: ${lista[0]}`);
  console.log(`Mayor: ${lista[lista.length - 1]}`);
}
