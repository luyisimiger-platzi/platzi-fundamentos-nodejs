// Este script un numero aleatorio entre MIN y MAX
// EXEC: node argv.js 1 2 3 4 5 8 13 21

const args = process.argv.slice(2);
let min = 1;
let max = 100;

if (args.length >= 2) {
    const from = parseInt(args[0], 10);
    const to = parseInt(args[1], 10);

    if (!isNaN(from) && !isNaN(to) && from < to) {
        min = from;
        max = to;
    } else {
        console.log("Rango invalido, usando valores por defecto(1-100)")
    }
}

const mynumber = min + Math.floor(Math.random() * (max - min + 1))

console.log(`Numero aleatorio entre ${min} y ${max}: ${mynumber}`);
