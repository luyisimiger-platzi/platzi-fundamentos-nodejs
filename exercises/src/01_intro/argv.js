// Este script imprime la lista de argumentos recibo desde la linea de comandos
// EXEC: node argv.js 1 2 3 4 5 8 13 21

const args = process.argv;

for (let i = 0; i < args.length; i++) {
    const x = args[i];
    console.log(x);
}