const crypto = require("crypto");

const text = "Hello, Crypto world!";
const hash = crypto.createHash("sha256").update(text).digest("hex");

console.log("texto original:", text);
console.log("Hash:", hash);


