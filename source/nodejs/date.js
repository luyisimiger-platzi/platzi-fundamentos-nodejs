const dateFormatter = require("platzidate");

console.log("Timestamp", dateFormatter.getTimestamp());
console.log("Fecha Español", dateFormatter.getLongTime());
console.log("Fecha Colombia", dateFormatter.getLongTime("es-CO"));
console.log("Fecha Ingles", dateFormatter.getLongTime("en-US"));