const fs = require("fs");
const filename = "example.txt";

// write to file
fs.writeFileSync(filename, "Contenido del archivo");
console.log(`write to file: ${filename}`);

// read from file
const content = fs.readFileSync(filename, "utf-8")
console.log(`read from file: ${content}`);

// update file
fs.appendFileSync(filename, "\nEsta es una nueva linea\nOK\n")
console.log(`update file: ${filename}`);

// delete file
fs.unlinkSync(filename)
console.log(`delete file: ${filename}`);

// verify file exists
fs.existsSync(filename) // true or false