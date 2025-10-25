const os = require("os");

function showSysInfo() {
    console.log(`sistema operativo: ${os.type()}`);
    console.log(`plataforma: ${os.platform()}`);
    console.log(`arquitectura: ${os.arch()}`);
    console.log(`version: ${os.release()}`);

    console.log("Memoria total:", os.totalmem());
    console.log("Memoria libre:", os.freemem());
    console.log("CPUs disponibles:", os.cpus().length);
    console.log("Directorio principal:", os.homedir());
    console.log("Nombre del host:", os.hostname());
}

showSysInfo();