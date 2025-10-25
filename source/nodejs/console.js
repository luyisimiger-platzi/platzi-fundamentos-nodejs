console.log(".log(): Hola mundo");
console.info(".info(): para informacion");
console.warn(".warn(): para advertencias");
console.error(".error(): para errores");

// Table

const people = [
    {name: "Pepito Perez", email: "pperez@mailsac.com", phone: "310542210"},
    {name: "Fulano Poe", email: "fpoe@mailsac.com", phone: "323521520"},
    {name: "Mengano Rua", email: "mrua@mailsac.com", phone: "3025623201"}
];

console.log(people);
console.table(people);
console.table(people, ['email', 'phone']); // solo algunas propiedades

// Time

console.time("QQQ");

for (let i=0 ; i < 1000000 ; i++) {
    // operacion que consume tiempo
}

console.timeEnd("QQQ");

// Count

console.count("mykey");
console.count("mykey");
console.count("mykey");
console.count("mykey");
console.count("mykey");
console.countReset("mykey");
console.count("mykey");

// Agrupacion

console.group("BackOffice")
console.log("Leonardo");
console.log("Alfonso");
console.group("Back");
console.log("Diego");
console.log("Jose");
console.groupEnd(); // Back
console.group("Complementos");
console.log("Luis");
console.log("Marco");
console.groupEnd(); // Complementos
console.groupEnd(); // BackOffice

// Afirmaciones

console.assert(1 === 1, 'Esto no se muestra');
console.assert(1 === 2, 'Esto SI se muestra');

// Clear

// console.clear();

console.trace("Mostrar pila de llamada actual");