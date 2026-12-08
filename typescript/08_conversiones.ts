const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

// Conversión de string a número usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`Energía total: ${energiaTotal}`);

//conversión de string a número usando number
const energiaTotal1 = Number(energiaRecibida) + recargaEnergia;
console.log(`Energía total (usando Number): ${energiaTotal1}`);

// Otra forma de conversión usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energía total (usando operador +): ${energiaTotal2}`);

// Conversión de número a string
const energiaTotalString = energiaTotal.toString();
console.log(`Energía total como string: ${energiaTotalString}`);

const energiaTotalstring2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalstring2) + recargaEnergia;
console.log('energia total (usando parsefloat: ${energiaTotalFloat}')